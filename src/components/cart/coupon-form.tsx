"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function CouponForm() {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Coupon logic would go here
        console.log("Coupon submitted");
    }

    return (
        <form className="flex w-full max-w-sm items-center space-x-2" onSubmit={handleSubmit}>
            <div className="grid flex-1 gap-2">
                <Label htmlFor="coupon" className="sr-only">
                Coupon
                </Label>
                <Input
                id="coupon"
                placeholder="Enter your coupon"
                />
            </div>
            <Button type="submit" className="mt-auto">Apply</Button>
        </form>
    )
}