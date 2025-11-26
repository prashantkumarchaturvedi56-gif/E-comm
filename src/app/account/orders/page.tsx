
'use client';

import { MainLayout } from '@/components/layout/main-layout';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal } from 'lucide-react';
import Image from 'next/image';

const orders = [
  {
    id: 'ORD001',
    date: '2023-10-26',
    status: 'Shipped',
    total: 41999,
    items: [
      {
        name: 'AeroGlide X1 Drone',
        image: 'https://images.unsplash.com/photo-1688332370949-3cc974978332?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxkcm9uZSUyMGZseWluZ3xlbnwwfHx8fDE3NjQwODA2Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
        quantity: 1,
      },
    ],
  },
  {
    id: 'ORD002',
    date: '2023-10-24',
    status: 'Processing',
    total: 15999,
    items: [
      {
        name: 'SoundSphere Air',
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHx3aXJlbGVzcyUyMGVhcmJ1ZHN8ZW58MHx8fHwxNzY0MTQ2NzExfDA&ixlib=rb-4.1.0&q=80&w=1080',
        quantity: 1,
      },
    ],
  },
  {
    id: 'ORD003',
    date: '2023-10-20',
    status: 'Delivered',
    total: 21999,
    items: [
      {
        name: 'ChronoPulse V2',
        image: 'https://images.unsplash.com/photo-1619037961380-5ab533fc7129?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxzbWFydHdhdGNoJTIwZGlzcGxheXxlbnwwfHx8fDE3NjQxNjMxMzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
        quantity: 1,
      },
    ],
  },
];

export default function OrdersPage() {
  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold font-headline mb-8">My Orders</h1>
        <Card>
          <CardHeader>
            <CardTitle>Order History</CardTitle>
            <CardDescription>
              View and manage your past orders.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>{order.date}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          order.status === 'Shipped'
                            ? 'default'
                            : order.status === 'Processing'
                            ? 'secondary'
                            : 'outline'
                        }
                      >
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Image
                          src={order.items[0].image}
                          alt={order.items[0].name}
                          width={40}
                          height={40}
                          className="rounded-md"
                        />
                        <span>
                          {order.items[0].name}
                          {order.items.length > 1 &&
                            ` + ${order.items.length - 1} more`}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      ₹{order.total.toLocaleString('en-IN')}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View Order</DropdownMenuItem>
                          <DropdownMenuItem>Track Shipment</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            Cancel Order
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
          <CardFooter className="flex justify-center">
             <Button variant="outline">Load More</Button>
          </CardFooter>
        </Card>
      </div>
    </MainLayout>
  );
}
