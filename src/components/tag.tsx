import * as React from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

/*
  Tag, TagLabel and TagLeftIcon on top of the shadcn Badge, with the metrics of
  the Chakra UI v2 Tag the site used before (subtle gray variant, md radius,
  line height 1.2, min height per size).
*/

const sizes = {
    sm: 'min-h-5 min-w-5 px-2 text-xs',
    md: 'min-h-6 min-w-6 px-2 text-sm',
    lg: 'min-h-8 min-w-8 px-3 text-base',
} as const;

type TagProps = React.ComponentProps<typeof Badge> & { size?: keyof typeof sizes };

export function Tag({ size = 'md', className, ...props }: TagProps) {
    return (
        <Badge
            variant="secondary"
            className={cn(
                'inline-flex h-auto w-auto max-w-full items-center justify-start gap-0 overflow-visible whitespace-normal rounded-md border-0 bg-[rgba(226,232,240,0.16)] py-0 align-top font-medium text-gray-200 transition-none',
                sizes[size],
                className,
                // last, because a text-size class would otherwise drop it in the merge
                'leading-[1.2]'
            )}
            {...props}
        />
    );
}

export function TagLabel({ className, ...props }: React.ComponentProps<'span'>) {
    return <span className={cn('line-clamp-1 leading-[1.2] text-ellipsis', className)} {...props} />;
}

export function TagLeftIcon({
    as: IconComponent,
    className,
}: {
    as: React.ElementType;
    className?: string;
}) {
    return <IconComponent className={cn('me-2 inline-block size-[1em] shrink-0 align-top', className)} aria-hidden focusable="false" />;
}
