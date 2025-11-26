
"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCart } from "@/hooks/use-cart";

export function CouponForm() {
    const [couponInput, setCouponInput] = useState("");
    const { applyCoupon, couponCode } = useCart();

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        applyCoupon(couponInput);
    }

    return (
        <form className="flex w-full max-w-sm items-start space-x-2" onSubmit={handleSubmit}>
            <div className="grid flex-1 gap-2">
                <Label htmlFor="coupon" className="sr-only">
                Coupon
                </Label>
                <Input
                  id="coupon"
                  placeholder="Enter your coupon"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  disabled={!!couponCode}
                />
            </div>
            <Button type="submit" className="mt-auto" disabled={!!couponCode}>
                {couponCode ? "Applied" : "Apply"}
            </Button>
        </form>
    )
}
