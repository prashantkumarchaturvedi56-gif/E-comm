
'use client';

import type { Review } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Star, StarHalf, UserCircle } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '../ui/separator';

interface ProductReviewsProps {
  reviews?: Review[];
}

const StarRating = ({ rating }: { rating: number }) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-1 text-amber-500">
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} className="w-5 h-5 fill-current" />
      ))}
      {halfStar && <StarHalf className="w-5 h-5 fill-current" />}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} className="w-5 h-5" />
      ))}
    </div>
  );
};

export function ProductReviews({ reviews }: ProductReviewsProps) {
  if (!reviews || reviews.length === 0) {
    return (
      <div className="mt-16 lg:mt-24">
        <h2 className="text-3xl font-bold font-headline mb-8">Customer Reviews</h2>
        <Card>
          <CardContent className="p-6">
            <p className="text-muted-foreground">No reviews yet. Be the first to review this product!</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const averageRating = reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length;

  return (
    <div className="mt-16 lg:mt-24">
      <h2 className="text-3xl font-bold font-headline mb-4">Customer Reviews</h2>
      <div className="flex items-center gap-2 mb-8">
        <StarRating rating={averageRating} />
        <span className="text-muted-foreground">({averageRating.toFixed(1)} out of 5)</span>
        <span className="text-muted-foreground ml-2">{reviews.length} review{reviews.length > 1 ? 's' : ''}</span>
      </div>

      <Card>
        <CardContent className="p-6 space-y-6">
          {reviews.map((review, index) => (
            <div key={review.id}>
                <div className="flex items-start gap-4">
                    <Avatar>
                        <AvatarFallback>
                           <UserCircle className="h-8 w-8 text-muted-foreground" />
                        </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <div className="flex items-center justify-between">
                            <p className="font-semibold">{review.author}</p>
                            <span className="text-sm text-muted-foreground">{new Date(review.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2 my-1">
                            <StarRating rating={review.rating} />
                        </div>
                        <h4 className="font-semibold mt-2">{review.title}</h4>
                        <p className="text-muted-foreground mt-1">{review.comment}</p>
                    </div>
                </div>
                 {index < reviews.length - 1 && <Separator className="mt-6" />}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
