markdown
# ArcGIS Pro on AWS EC2 — Setup & CLI Cheatsheet

This repository documents the AWS infrastructure and daily workflow for running **ArcGIS Pro** (basic 2D GIS) on a Windows Server 2022 EC2 instance with a persistent EBS data drive.

---

## AWS Resource IDs

Keep track of your provisioned resources:

| Resource | ID / Value | Notes |
| :--- | :--- | :--- |
| **EC2 Instance ID** | `i-089df74247f5bdab7` | `m6i.xlarge` (4 vCPUs, 16 GB RAM, Windows Server 2022) |
| **Root Volume (`C:\`)** | `80 GB gp3` | OS & ArcGIS Pro installation (`DeleteOnTermination: true`) |
| **Data Volume (`D:\`)** | `vol-059c89aabe2638e6f` | `100 GB gp3` persistent GIS data (`DeleteOnTermination: false`) |
| **Security Group ID** | `sg-0b35b5febdbb45441` | `arcgis-rdp-sg` (TCP port `3389` restricted to your IP) |
| **VPC ID** | `vpc-aacd62c0` | Custom VPC |
| **Key Pair** | `arcgis-win-key.pem` | Local RSA private key for decrypting `Administrator` password |

---

## Daily Workflow (Start, Connect & Stop)

### 1. Start the Instance & Authorize Your Current IP
Because EC2 releases public IPs when stopped—and home/campus Wi-Fi IPs can change—run this block before connecting:

```bash
export INSTANCE_ID="i-089df74247f5bdab7"
export SG_ID="sg-0b35b5febdbb45441"

# 1. Start the EC2 instance
aws ec2 start-instances --instance-ids "\$INSTANCE_ID"
aws ec2 wait instance-running --instance-ids "\$INSTANCE_ID"

# 2. Authorize your current IPv4 address for RDP (port 3389)
MY_IP=\$(curl -s4 https://ifconfig.me | tr -d '[:space:]')
aws ec2 authorize-security-group-ingress \
  --group-id "\$SG_ID" \
  --protocol tcp \
  --port 3389 \
  --cidr "\({MY_IP}/32" 2>/dev/null \vert{}\vert{} echo "IP \){MY_IP}/32 already authorized"

# 3. Print the new Public IP
PUBLIC_IP=\$(aws ec2 describe-instances \
  --instance-ids "\$INSTANCE_ID" \
  --query "Reservations[0].Instances[0].PublicIpAddress" \
  --output text)

echo "Connect via RDP to: \$PUBLIC_IP (User: Administrator)"
```

### 2. Retrieve Decrypted Windows Password (If Needed)
```bash
aws ec2 get-password-data \
  --instance-id i-089df74247f5bdab7 \
  --priv-launch-key arcgis-win-key.pem \
  --query "PasswordData" \
  --output text
```

### 3. Connect from macOS
* **Royal TSX (GUI):** Open your saved `.rtsx` document, update the **Computer Name** field with the new `$PUBLIC_IP`, and double-click to connect. *(Free Lite mode supports up to 10 connections indefinitely.)*
* **FreeRDP (CLI alternative):**
  ```bash
  xfreerdp /v:\$PUBLIC_IP /u:Administrator /p:'<PASSWORD>' /dynamic-resolution +clipboard
  ```

### 4. Stop the Instance When Finished (Avoid Compute Charges)
**Always stop the instance when done.** Stopping halts hourly compute/Windows license charges (~$0.40/hr); you only pay for EBS storage (~$17/month total for 180 GB `gp3`).

```bash
aws ec2 stop-instances --instance-ids i-089df74247f5bdab7

# Verify state reaches "stopped"
aws ec2 describe-instances \
  --instance-ids i-089df74247f5bdab7 \
  --query "Reservations[0].Instances[0].State.Name" \
  --output text
```

---

## Initial Provisioning Reference (From Scratch)

Commands used to build the environment from zero:

```bash
# 1. Create Key Pair
aws ec2 create-key-pair \
  --key-name arcgis-win-key \
  --key-type rsa \
  --query "KeyMaterial" \
  --output text > arcgis-win-key.pem
chmod 400 arcgis-win-key.pem

# 2. Create Security Group
SG_ID=\$(aws ec2 create-security-group \
  --group-name arcgis-rdp-sg \
  --description "Allow RDP for ArcGIS Desktop" \
  --vpc-id vpc-aacd62c0 \
  --query "GroupId" \
  --output text)

# 3. Launch Windows Server 2022 Instance
INSTANCE_ID=\$(aws ec2 run-instances \
  --image-id resolve:ssm:/aws/service/ami-windows-latest/Windows_Server-2022-English-Full-Base \
  --instance-type m6i.xlarge \
  --key-name arcgis-win-key \
  --security-group-ids "\$SG_ID" \
  --block-device-mappings '[{"DeviceName":"/dev/sda1","Ebs":{"VolumeSize":80,"VolumeType":"gp3","DeleteOnTermination":true}}]' \
  --tag-specifications 'ResourceType=instance,Tags=[{Key=Name,Value=ArcGIS-2D-Workstation}]' \
  --query "Instances[0].InstanceId" \
  --output text)

# 4. Create & Attach Persistent Data Volume (in the same Availability Zone)
AZ=\$(aws ec2 describe-instances \
  --instance-ids "\$INSTANCE_ID" \
  --query "Reservations[0].Instances[0].Placement.AvailabilityZone" \
  --output text)

DATA_VOL_ID=\$(aws ec2 create-volume \
  --availability-zone "\$AZ" \
  --size 100 \
  --volume-type gp3 \
  --tag-specifications 'ResourceType=volume,Tags=[{Key=Name,Value=ArcGIS-GIS-Data}]' \
  --query "VolumeId" \
  --output text)

aws ec2 attach-volume \
  --volume-id "\$DATA_VOL_ID" \
  --instance-id "\$INSTANCE_ID" \
  --device xvdf
```

---

## Windows Server & ArcGIS Pro Setup Notes

* **Initialize `D:\` Drive (One-Time PowerShell Admin):**
  ```powershell
  Get-Disk | Where-Object PartitionStyle -Eq "RAW" | Initialize-Disk -PartitionStyle GPT -PassThru | New-Partition -AssignDriveLetter -UseMaximumSize | Format-Volume -FileSystem NTFS -NewFileSystemLabel "GIS_Data" -Confirm:\$false
  ```
* **Prerequisites for ArcGIS Pro 3.7+:**
  1. **.NET Desktop Runtime 10.0.x (x64)** — Download the Windows `x64` installer from [dotnet.microsoft.com](https://dotnet.microsoft.com/en-us/download/dotnet/10.0).
  2. **Microsoft Edge WebView2 Runtime** — Download the **Evergreen Standalone Installer (`x64`)** from [https://microsoft.com](https://microsoft.com).
* **Storage Hygiene:**
  * Install ArcGIS Pro on **`C:\Program Files\ArcGIS\Pro\`**.
  * Set default project folder to **`D:\Projects`** (**Settings > Options > General**) so all `.aprx`, `.gdb`, and shapefiles persist across instance terminations.
  * Delete the extracted installer folder (`C:\Users\Administrator\Documents\ArcGIS Pro 3.8`) after installation to reclaim ~6 GB on `C:\`.
* **2D Performance Tip:** If map panning feels laggy without a dedicated GPU, switch **Settings > Options > Display > Rendering engine** from DirectX to **OpenGL**.
* **Reattaching `D:\` to a Replacement Instance:** Launch the new instance in the same Availability Zone (`$AZ`), run `aws ec2 attach-volume --volume-id vol-059c89aabe2638e6f --instance-id <NEW_ID> --device xvdf`, and bring the disk **Online** in Windows Disk Management (do **not** format).
Use code with caution.
(Security reminder: Add *.pem to your .gitignore before committing so your private key file arcgis-win-key.pem is never pushed to Git.)
Would you also like a ready-to-run gis-ec2.sh helper script (./gis-ec2.sh start / ./gis-ec2.sh stop) and a .gitignore file to commit alongside this README.md?
