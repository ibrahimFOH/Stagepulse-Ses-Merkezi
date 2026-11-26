package com.stagepulse.sesmerkezi

import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class SecurityContractTest {
    @Test
    fun callbackIdsAreBoundedAndCharacterRestricted() {
        assertTrue(SecurityContract.isValidCallbackId("request_123-ABC"))
        assertFalse(SecurityContract.isValidCallbackId(""))
        assertFalse(SecurityContract.isValidCallbackId("bad id"))
        assertFalse(SecurityContract.isValidCallbackId("x".repeat(65)))
    }

    @Test
    fun webAssetOriginMustUseTheInternalHttpsHost() {
        assertTrue(SecurityContract.isTrustedWebAssetOrigin("https", "appassets.androidplatform.net"))
        assertFalse(SecurityContract.isTrustedWebAssetOrigin("http", "appassets.androidplatform.net"))
        assertFalse(SecurityContract.isTrustedWebAssetOrigin("https", "example.com"))
    }

    @Test
    fun oscTargetsAreLimitedToLoopbackOrPrivateLan() {
        assertTrue(SecurityContract.isAllowedOscTarget("127.0.0.1", 9000))
        assertTrue(SecurityContract.isAllowedOscTarget("192.168.1.20", 8000))
        assertTrue(SecurityContract.isAllowedOscTarget("10.0.0.5", 8000))
        assertFalse(SecurityContract.isAllowedOscTarget("8.8.8.8", 8000))
        assertFalse(SecurityContract.isAllowedOscTarget("0.0.0.0", 8000))
        assertFalse(SecurityContract.isAllowedOscTarget("239.1.1.1", 8000))
        assertFalse(SecurityContract.isAllowedOscTarget("192.168.1.20", 65536))
        assertFalse(SecurityContract.isAllowedOscTarget("host.example", 8000))
    }
}
