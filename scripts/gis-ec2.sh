#!/usr/bin/env bash
set -euo pipefail

INSTANCE_ID="i-089df74247f5bdab7"
SG_ID="sg-0b35b5febdbb45441"
KEY_FILE="arcgis-win-key.pem"

get_public_ip() {
  aws ec2 describe-instances \
    --instance-ids "$INSTANCE_ID" \
    --query "Reservations[0].Instances[0].PublicIpAddress" \
    --output text
}

get_state() {
  aws ec2 describe-instances \
    --instance-ids "$INSTANCE_ID" \
    --query "Reservations[0].Instances[0].State.Name" \
    --output text
}

case "${1:-}" in
  start)
    echo "Starting instance $INSTANCE_ID..."
    aws ec2 start-instances --instance-ids "$INSTANCE_ID" >/dev/null
    aws ec2 wait instance-running --instance-ids "$INSTANCE_ID"

    MY_IP=$(curl -s4 https://ifconfig.me | tr -d '[:space:]')
    if [[ -n "$MY_IP" ]]; then
      aws ec2 authorize-security-group-ingress \
        --group-id "$SG_ID" \
        --protocol tcp \
        --port 3389 \
        --cidr "${MY_IP}/32" >/dev/null 2>&1 || true
      echo "RDP port 3389 allowed for IP: ${MY_IP}/32"
    fi

    PUBLIC_IP=$(get_public_ip)
    echo ""
    echo "Instance is RUNNING"
    echo "  Public IP : $PUBLIC_IP"
    echo "  Username  : Administrator"
    ;;

  stop)
    echo "Stopping instance $INSTANCE_ID..."
    aws ec2 stop-instances --instance-ids "$INSTANCE_ID" >/dev/null
    aws ec2 wait instance-stopped --instance-ids "$INSTANCE_ID"
    echo "Instance is STOPPED (compute billing halted)."
    ;;

  status)
    STATE=$(get_state)
    PUBLIC_IP=$(get_public_ip)
    echo "Instance : $INSTANCE_ID"
    echo "State    : $STATE"
    echo "Public IP: $PUBLIC_IP"
    ;;

  password)
    if [[ ! -f "$KEY_FILE" ]]; then
      echo "Error: $KEY_FILE not found in current directory." >&2
      exit 1
    fi
    aws ec2 get-password-data \
      --instance-id "$INSTANCE_ID" \
      --priv-launch-key "$KEY_FILE" \
      --query "PasswordData" \
      --output text
    ;;

  *)
    echo "Usage: $0 {start|stop|status|password}"
    exit 1
    ;;
esac
