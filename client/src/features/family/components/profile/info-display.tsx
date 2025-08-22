import clsx from 'clsx';
import DOMPurify from 'dompurify';
import { Copy } from 'lucide-react';

import { Button } from '@/components/ui/button';

export const InfoDisplay = ({
  text,
  emptyText,
  title,
  handleCopy,
  icon,
  className,
  asHtml,
}: {
  title: string;
  text?: string;
  emptyText?: string;
  handleCopy?: (data: string, name: string) => void;
  icon?: React.ReactNode;
  className?: string;
  asHtml?: boolean;
}) => {
  return (
    <div>
      <dt className="flex items-center text-muted-foreground font-roboto gap-2 font-medium mb-3 [&>svg]:size-5">
        {icon} {title}{' '}
        {handleCopy && text && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleCopy(text, title)}
          >
            <Copy />
          </Button>
        )}
      </dt>
      <dd
        className={clsx(
          text ? 'whitespace-pre-wrap' : 'text-muted-foreground/40 italic',
          className,
        )}
      >
        {text ? (
          asHtml ? (
            <div
              className="prose-wrapper"
              dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(text) }}
            />
          ) : (
            text
          )
        ) : (
          emptyText
        )}
      </dd>
    </div>
  );
};
