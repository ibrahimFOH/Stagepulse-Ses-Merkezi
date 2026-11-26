import ipaddress

import pytest

from core.bridge_policy import validate_osc_target


@pytest.mark.parametrize("host", ["127.0.0.1", "10.10.0.2", "172.16.5.10", "192.168.1.20"])
def test_allows_loopback_and_private_lan_osc_targets(host):
    address, port = validate_osc_target(host, "8000")
    assert isinstance(address, ipaddress.IPv4Address)
    assert port == 8000


@pytest.mark.parametrize("host", ["8.8.8.8", "1.1.1.1", "169.254.1.2", "239.1.1.1", "0.0.0.0", "::1"])
def test_rejects_public_link_local_multicast_and_ipv6_osc_targets(host):
    with pytest.raises(ValueError):
        validate_osc_target(host, 8000)


@pytest.mark.parametrize("port", [0, -1, 65536, "abc", "1.2"])
def test_rejects_invalid_osc_ports(port):
    with pytest.raises(ValueError):
        validate_osc_target("192.168.1.20", port)
