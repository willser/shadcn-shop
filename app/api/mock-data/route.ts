import { NextApiRequest, NextApiResponse } from "next";
import { NextResponse } from "next/server";
import { Order } from "@/lib/types/order.type";
import { User } from "@/lib/types/user.type";
import { Payment } from "@/lib/types/payment.type";

export async function GET() {
    // 创建一些用户数据
    const users: User[] = [
        { id: "u1", name: "Ken Thompson", email: "ken99@example.com", phone: "123-456-7890", address: "123 Main St, City, Country" },
        { id: "u2", name: "Abraham Lincoln", email: "Abe45@example.com", phone: "234-567-8901" },
        { id: "u3", name: "Monserrat Garcia", email: "Monserrat44@example.com", address: "456 Oak Ave, Town, Country" },
        { id: "u4", name: "Silas Johnson", email: "Silas22@example.com", phone: "345-678-9012", address: "789 Pine Blvd, Village, Country" },
        { id: "u5", name: "Carmella Smith", email: "carmella@example.com" }
    ];

    // 创建订单数据
    const orders: Order[] = [
        {
            orderId: "ord-001",
            buyer: users[0],
            payment: {
                paymentId: "pay-001",
                method: "credit_card",
                amount: 316,
                totalAmount: 330,
                discountAmount: 30,
                shippingFee: 16,
                payableAmount: 316,
                status: "paid",
                paidAt: "2023-11-15T14:23:45Z",
                externalTransactionId: "tx_cc_12345678"
            },
            status: "paid",
            createdAt: "2023-11-15T14:20:30Z",
            updatedAt: "2023-11-15T14:23:45Z"
        },
        {
            orderId: "ord-002",
            buyer: users[1],
            payment: {
                paymentId: "pay-002",
                method: "paypal",
                amount: 242,
                totalAmount: 262,
                discountAmount: 30,
                shippingFee: 10,
                payableAmount: 242,
                status: "paid",
                paidAt: "2023-11-16T09:45:12Z",
                externalTransactionId: "tx_pp_87654321"
            },
            status: "shipped",
            createdAt: "2023-11-16T09:40:22Z",
            updatedAt: "2023-11-17T10:15:00Z",
            note: "Please leave package at front door"
        },
        {
            orderId: "ord-003",
            buyer: users[2],
            payment: {
                paymentId: "pay-003",
                method: "alipay",
                amount: 837,
                totalAmount: 857,
                discountAmount: 0,
                shippingFee: 20,
                payableAmount: 857,
                status: "pending"
            },
            status: "created",
            createdAt: "2023-11-18T16:32:10Z",
            updatedAt: "2023-11-18T16:32:10Z"
        },
        {
            orderId: "ord-004",
            buyer: users[3],
            payment: {
                paymentId: "pay-004",
                method: "credit_card",
                amount: 874,
                totalAmount: 894,
                discountAmount: 40,
                shippingFee: 20,
                payableAmount: 874,
                status: "paid",
                paidAt: "2023-11-19T11:28:33Z",
                externalTransactionId: "tx_cc_45678901"
            },
            status: "completed",
            createdAt: "2023-11-19T11:25:17Z",
            updatedAt: "2023-11-22T09:15:00Z"
        },
        {
            orderId: "ord-005",
            buyer: users[4],
            payment: {
                paymentId: "pay-005",
                method: "other",
                amount: 721,
                totalAmount: 741,
                discountAmount: 0,
                shippingFee: 20,
                payableAmount: 741,
                status: "failed"
            },
            status: "cancelled",
            createdAt: "2023-11-20T15:43:21Z",
            updatedAt: "2023-11-20T15:50:00Z",
            note: "Payment failed, order cancelled automatically"
        }
    ];

    return NextResponse.json({
        code: 0,
        message: "success",
        data: orders,
    });
}
