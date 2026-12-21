package com.stagepulse.sesmerkezi

import java.net.InetAddress

/**
 * Pure JVM security contracts shared by the Android bridge and unit tests.
 * OSC is intentionally limited to loopback and private LAN IPv4 targets.
 */
internal object SecurityContract {
    private val callbackIdPattern = Regex("^[A-Za-z0-9_-]{1,64}$")

    fun isValidCallbackId(value: String): Boolean = callbackIdPattern.matches(value)

    fun isTrustedWebAssetOrigin(scheme: String, host: String): Boolean =
        scheme.equals("https", ignoreCase = true) &&
            host.equals("appassets.androidplatform.net", ignoreCase = true)

    fun isTrustedEducationPdfUrl(scheme: String, host: String, path: String, hasToken: Boolean): Boolean =
        scheme.equals("https", ignoreCase = true) &&
            host.equals("itasctyjzyewcykozuex.supabase.co", ignoreCase = true) &&
            path.startsWith("/storage/v1/object/sign/sesm-education-pdfs/") &&
            hasToken

    fun isAllowedOscTarget(host: String, port: Int): Boolean {
        if (port !in 1..65535) return false
        val parts = host.split('.')
        if (parts.size != 4) return false
        val octets = parts.map { part ->
            if (part.isEmpty() || part.length > 3 || part.any { !it.isDigit() }) return false
            part.toIntOrNull()?.takeIf { it in 0..255 } ?: return false
        }
        val address = try {
            InetAddress.getByAddress(octets.map(Int::toByte).toByteArray())
        } catch (_: Exception) {
            return false
        }
        return address.address.size == 4 &&
            !address.isAnyLocalAddress &&
            !address.isMulticastAddress &&
            (address.isLoopbackAddress || address.isSiteLocalAddress)
    }
}
