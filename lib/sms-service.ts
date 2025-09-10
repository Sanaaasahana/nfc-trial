// SMS Service for sending OTP and receipts
export class SMSService {
  private static instance: SMSService
  private apiKey: string
  private baseUrl: string

  private constructor() {
    // In production, these would come from environment variables
    this.apiKey = process.env.SMS_API_KEY || "demo-api-key"
    this.baseUrl = process.env.SMS_API_URL || "https://api.sms-provider.com"
  }

  public static getInstance(): SMSService {
    if (!SMSService.instance) {
      SMSService.instance = new SMSService()
    }
    return SMSService.instance
  }

  async sendOTP(phoneNumber: string, otp: string): Promise<{ success: boolean; messageId?: string; error?: string }> {
    try {
      // Demo mode - log to console
      console.log(`[SMS] Sending OTP to ${phoneNumber}: ${otp}`)

      // In production, make actual API call to SMS provider
      const response = await this.mockSMSAPI({
        to: phoneNumber,
        message: `Your verification code is: ${otp}. This code will expire in 5 minutes.`,
        type: "otp",
      })

      return {
        success: true,
        messageId: response.messageId,
      }
    } catch (error) {
      console.error("Error sending OTP:", error)
      return {
        success: false,
        error: "Failed to send OTP",
      }
    }
  }

  async sendReceipt(
    phoneNumber: string,
    orderDetails: {
      orderId: string
      customerName: string
      total: number
      items: Array<{ name: string; quantity: number; price: number }>
    },
  ): Promise<{ success: boolean; messageId?: string; error?: string }> {
    try {
      const itemsList = orderDetails.items.map((item) => `${item.name} x${item.quantity} - $${item.price}`).join("\n")

      const message = `
Order Confirmation #${orderDetails.orderId}

Dear ${orderDetails.customerName},
Your order has been confirmed!

Items:
${itemsList}

Total: $${orderDetails.total.toFixed(2)}

Thank you for your purchase!
      `.trim()

      console.log(`[SMS] Sending receipt to ${phoneNumber}`)

      const response = await this.mockSMSAPI({
        to: phoneNumber,
        message,
        type: "receipt",
      })

      return {
        success: true,
        messageId: response.messageId,
      }
    } catch (error) {
      console.error("Error sending receipt:", error)
      return {
        success: false,
        error: "Failed to send receipt",
      }
    }
  }

  private async mockSMSAPI(payload: {
    to: string
    message: string
    type: string
  }): Promise<{ messageId: string; status: string }> {
    // Mock SMS API response
    await new Promise((resolve) => setTimeout(resolve, 1000)) // Simulate API delay

    return {
      messageId: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      status: "sent",
    }
  }
}

export const smsService = SMSService.getInstance()
