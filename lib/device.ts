import { headers } from "next/headers"

export async function isMobileDevice(): Promise<boolean> {
  const headersList = await headers()
  const userAgent = headersList.get("user-agent") || ""

  const mobileRegex =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/i
  return mobileRegex.test(userAgent)
}
