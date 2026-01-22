import { Spinner } from '@/components/ui/spinner'
import { cn } from '@/lib/utils';


interface Props {
    className?: string
}
export const AppSpinner = ({ className }: Props) => {

    return (
        <div className="flex items-center justify-center">
            <Spinner className={cn("text-primary", className)} />
        </div>
    )
}