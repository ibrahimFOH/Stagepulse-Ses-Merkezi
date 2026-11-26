"""Windows native-bridge network target policy."""
from __future__ import annotations

import ipaddress
import re
from typing import Any


def validate_osc_target(host: Any, port: Any) -> tuple[ipaddress.IPv4Address, int]:
    """Allow OSC only to loopback or private IPv4 LAN addresses."""
    try:
        address = ipaddress.ip_address(str(host).strip())
    except ValueError as exc:
        raise ValueError("OSC hedefi geçerli bir IPv4 adresi olmalı.") from exc
    if not isinstance(address, ipaddress.IPv4Address):
        raise ValueError("OSC hedefi IPv4 adresi olmalı.")
    if not (address.is_loopback or address.is_private) or (
        address.is_link_local or address.is_multicast or address.is_unspecified or address.is_reserved
    ):
        raise ValueError("OSC hedefi loopback veya güvenilir özel LAN IPv4 adresi olmalı.")
    port_text = str(port).strip()
    if not re.fullmatch(r"\d{1,5}", port_text):
        raise ValueError("OSC UDP portu 1–65535 arasında tam sayı olmalı.")
    target_port = int(port_text)
    if not 1 <= target_port <= 65535:
        raise ValueError("OSC UDP portu 1–65535 arasında olmalı.")
    return address, target_port
