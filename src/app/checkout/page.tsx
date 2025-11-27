
'use client';

import { useCart } from '@/hooks/use-cart';
import { MainLayout } from '@/components/layout/main-layout';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { CreditCard, Banknote, Landmark, Wallet, Calendar, Lock } from 'lucide-react';
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';

const checkoutSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email address"),
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  zip: z.string().min(1, "ZIP code is required"),
  country: z.string().min(1, "Country is required"),
  paymentMethod: z.enum(["card", "netbanking", "upi", "cod"]),
  cardName: z.string().optional(),
  cardNumber: z.string().optional(),
  cardExpiry: z.string().optional(),
  cardCvc: z.string().optional(),
}).refine(data => {
    if (data.paymentMethod === 'card') {
        return !!data.cardName && !!data.cardNumber && !!data.cardExpiry && !!data.cardCvc;
    }
    return true;
}, {
    message: "Please fill in all card details",
    path: ['cardName'] // you can pick any of the card fields
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const { cartItems, discountedTotal, cartCount, discount, cartTotal, clearCart } = useCart();
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: "",
      email: "",
      address: "",
      city: "",
      state: "",
      zip: "",
      country: "India",
      paymentMethod: "card",
      cardName: "",
      cardNumber: "",
      cardExpiry: "",
      cardCvc: "",
    }
  });

  const paymentMethod = form.watch("paymentMethod");

  const onSubmit = (data: CheckoutFormValues) => {
    toast({
      title: 'Order Placed!',
      description: 'Thank you for your purchase.',
    });
    clearCart();
    router.push('/');
  };

  if (cartCount === 0) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-3xl font-bold font-headline mb-4">Checkout</h1>
          <p>Your cart is empty. Add some products before checking out.</p>
          <Button asChild className="mt-4">
            <Link href="/products">Continue Shopping</Link>
          </Button>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold font-headline mb-8">Checkout</h1>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                {/* Shipping Information */}
                <Card>
                    <CardHeader>
                    <CardTitle>Shipping Information</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField control={form.control} name="fullName" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Full Name</FormLabel>
                                <FormControl>
                                    <Input {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="email" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                    <Input type="email" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <div className="md:col-span-2">
                        <FormField control={form.control} name="address" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Address</FormLabel>
                                <FormControl>
                                    <Input {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        </div>
                         <FormField control={form.control} name="city" render={({ field }) => (
                            <FormItem>
                                <FormLabel>City</FormLabel>
                                <FormControl>
                                    <Input {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                         <FormField control={form.control} name="state" render={({ field }) => (
                            <FormItem>
                                <FormLabel>State</FormLabel>
                                <FormControl>
                                    <Input {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                         <FormField control={form.control} name="zip" render={({ field }) => (
                            <FormItem>
                                <FormLabel>ZIP Code</FormLabel>
                                <FormControl>
                                    <Input {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                         <FormField control={form.control} name="country" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Country</FormLabel>
                                <FormControl>
                                    <Input {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                    </CardContent>
                </Card>

                {/* Payment Method */}
                <Card>
                    <CardHeader>
                    <CardTitle>Payment Method</CardTitle>
                    </CardHeader>
                    <CardContent>
                    <FormField
                        control={form.control}
                        name="paymentMethod"
                        render={({ field }) => (
                            <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="space-y-4"
                            >
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                    <RadioGroupItem value="card" id="card" />
                                </FormControl>
                                <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer font-normal">
                                    <CreditCard className="w-5 h-5" />
                                    Credit/Debit Card
                                </Label>
                                </FormItem>
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                    <RadioGroupItem value="netbanking" id="netbanking" />
                                </FormControl>
                                <Label htmlFor="netbanking" className="flex items-center gap-2 cursor-pointer font-normal">
                                    <Landmark className="w-5 h-5" />
                                    Net Banking
                                </Label>
                                </FormItem>
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                    <RadioGroupItem value="upi" id="upi" />
                                </FormControl>
                                <Label htmlFor="upi" className="flex items-center gap-2 cursor-pointer font-normal">
                                    <Wallet className="w-5 h-5" />
                                    UPI
                                </Label>
                                </FormItem>
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                    <RadioGroupItem value="cod" id="cod" />
                                </FormControl>
                                <Label htmlFor="cod" className="flex items-center gap-2 cursor-pointer font-normal">
                                    <Banknote className="w-5 h-5" />
                                    Cash on Delivery
                                </Label>
                                </FormItem>
                            </RadioGroup>
                        )}
                        />
                         {paymentMethod === 'card' && (
                            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 border-t pt-6">
                               <div className="md:col-span-2">
                                <FormField control={form.control} name="cardName" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Name on Card</FormLabel>
                                        <FormControl>
                                            <Input {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                               </div>
                               <div className="md:col-span-2">
                                <FormField control={form.control} name="cardNumber" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Card Number</FormLabel>
                                        <FormControl>
                                            <div className="relative">
                                                <Input {...field} placeholder="0000 0000 0000 0000" />
                                                <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                            </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                               </div>
                                <FormField control={form.control} name="cardExpiry" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Expiry (MM/YY)</FormLabel>
                                        <FormControl>
                                             <div className="relative">
                                                <Input {...field} placeholder="MM/YY" />
                                                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                            </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="cardCvc" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>CVC</FormLabel>
                                        <FormControl>
                                             <div className="relative">
                                                <Input {...field} placeholder="123" />
                                                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                            </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                            </div>
                        )}
                    </CardContent>
                </Card>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                <Card className="sticky top-20">
                    <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                    {cartItems.map((item) => (
                        <div key={item.id + (item.selectedColor || '')} className="flex justify-between items-center">
                        <div className="flex items-center gap-4">
                            <Image src={item.image} alt={item.name} width={48} height={48} className="rounded-md" />
                            <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-muted-foreground">
                                Qty: {item.quantity}
                            </p>
                            </div>
                        </div>
                        <p>₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                        </div>
                    ))}
                    <Separator />
                    <div className="space-y-2">
                        <div className="flex justify-between">
                        <span>Subtotal ({cartCount} items)</span>
                        <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                        </div>
                        {discount > 0 && (
                        <div className="flex justify-between text-green-600">
                            <span>Discount</span>
                            <span>- ₹{(cartTotal - discountedTotal).toLocaleString('en-IN')}</span>
                        </div>
                        )}
                        <div className="flex justify-between">
                        <span>Shipping</span>
                        <span>Free</span>
                        </div>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-bold text-lg">
                        <span>Order Total</span>
                        <span>₹{discountedTotal.toLocaleString('en-IN')}</span>
                    </div>
                    </CardContent>
                    <CardFooter>
                    <Button type="submit" size="lg" className="w-full">
                        Place Order
                    </Button>
                    </CardFooter>
                </Card>
                </div>
            </div>
            </form>
        </Form>
      </div>
    </MainLayout>
  );
}

    