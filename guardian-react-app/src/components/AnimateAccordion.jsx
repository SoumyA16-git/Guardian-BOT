import * as React from 'react';
import { ChevronDownIcon } from 'lucide-react';

import {
  Accordion as AccordionPrimitive,
  AccordionItem as AccordionItemPrimitive,
  AccordionHeader as AccordionHeaderPrimitive,
  AccordionTrigger as AccordionTriggerPrimitive,
  AccordionContent as AccordionContentPrimitive,
} from './animate-ui/primitives/radix/accordion';

function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

function Accordion(props) {
  return <AccordionPrimitive {...props} />;
}

function AccordionItem({ className, ...props }) {
  return (
    <AccordionItemPrimitive
      className={cn('border-b last:border-b-0', className)}
      style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}
      {...props}
    />
  );
}

function AccordionTrigger({
  className,
  children,
  showArrow = true,
  ...props
}) {
  return (
    <AccordionHeaderPrimitive className="flex">
      <AccordionTriggerPrimitive
        className={cn(
          'flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline [&[data-state=open]>svg]:rotate-180',
          className,
        )}
        style={{
          background: 'none',
          border: 'none',
          color: 'white',
          cursor: 'pointer',
          width: '100%',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '16px',
          borderRadius: '6px',
          padding: '16px 0',
          textAlign: 'left',
          fontSize: '14px',
          fontWeight: '500',
          fontFamily: "'Inter', sans-serif",
        }}
        {...props}
      >
        {children}
        {showArrow && (
          <ChevronDownIcon 
            style={{
              color: 'rgba(255, 255, 255, 0.5)',
              pointerEvents: 'none',
              width: '16px',
              height: '16px',
              flexShrink: 0,
              transform: 'translateY(2px)',
              transition: 'transform 200ms',
            }}
          />
        )}
      </AccordionTriggerPrimitive>
    </AccordionHeaderPrimitive>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}) {
  return (
    <AccordionContentPrimitive {...props}>
      <div 
        className={cn('text-sm pt-0 pb-4', className)}
        style={{
          fontSize: '14px',
          paddingTop: 0,
          paddingBottom: '16px',
          color: 'rgba(255, 255, 255, 0.7)',
          lineHeight: '1.6',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {children}
      </div>
    </AccordionContentPrimitive>
  );
}

export {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
};
