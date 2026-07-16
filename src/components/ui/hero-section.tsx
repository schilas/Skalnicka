"use client"

import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { ArrowRight, Star, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export interface FinancialHeroProps {
  title: React.ReactNode;
  description: string;
  buttonText: string;
  buttonLink: string;
  imageUrl1: string;
  imageUrl2: string;
  className?: string;
  onButtonClick?: () => void;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  ratingBadge?: {
    score: number;
    label: string;
  };
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

const cardsVariants: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: 'easeOut',
      staggerChildren: 0.3,
    },
  },
};

const cardItemVariants: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0 },
};

/**
 * A responsive hero section component with animated text and card images.
 * Adapted from Hero.txt for Chata Skalnička with full Slovak support and booking modal trigger.
 */
export const FinancialHero = ({
  title,
  description,
  buttonText,
  buttonLink,
  imageUrl1,
  imageUrl2,
  className,
  onButtonClick,
  secondaryButtonText,
  secondaryButtonLink,
  ratingBadge,
}: FinancialHeroProps) => {
  const gridBackgroundStyle = {
    backgroundImage:
      'linear-gradient(hsl(var(--border)) 1px, transparent 1px), linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px)',
    backgroundSize: '3rem 3rem',
  };

  const handleCTA = (e: React.MouseEvent) => {
    if (onButtonClick) {
      e.preventDefault();
      onButtonClick();
    }
  };

  return (
    <section
      className={cn(
        'relative w-full overflow-hidden bg-background text-foreground pt-12 md:pt-16 pb-16',
        className
      )}
    >
      <div
        className="absolute inset-0 opacity-40 dark:opacity-20"
        style={gridBackgroundStyle}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background pointer-events-none" />

      <motion.div
        className="relative container mx-auto flex min-h-[75vh] items-center justify-between px-6 py-12 lg:py-20 lg:flex-row flex-col gap-12"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Left: Text Content */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left lg:w-1/2 z-10">
          {ratingBadge && (
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-400 text-sm font-medium mb-6 shadow-sm"
            >
              <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
              <span>
                <strong>{ratingBadge.score} / 10</strong> – {ratingBadge.label}
              </span>
            </motion.div>
          )}

          <motion.h1
            className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight"
            variants={itemVariants}
          >
            {title}
          </motion.h1>

          <motion.p
            className="mt-6 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed"
            variants={itemVariants}
          >
            {description}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            {onButtonClick ? (
              <Button
                size="lg"
                onClick={handleCTA}
                className="h-12 px-8 text-base font-semibold shadow-lg hover:shadow-xl transition-all w-full sm:w-auto bg-amber-600 hover:bg-amber-700 text-white"
              >
                <Calendar className="mr-2 h-5 w-5" />
                {buttonText}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            ) : (
              <a
                href={buttonLink}
                className="w-full sm:w-auto"
              >
                <Button
                  size="lg"
                  className="h-12 px-8 text-base font-semibold shadow-lg w-full sm:w-auto bg-amber-600 hover:bg-amber-700 text-white"
                >
                  {buttonText}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
            )}

            {secondaryButtonText && secondaryButtonLink && (
              <a
                href={secondaryButtonLink}
                className="w-full sm:w-auto"
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 px-8 text-base font-medium w-full sm:w-auto border-border hover:bg-accent"
                >
                  {secondaryButtonText}
                </Button>
              </a>
            )}
          </motion.div>
        </div>

        {/* Right: Card Images */}
        <motion.div
          className="relative lg:w-1/2 min-h-[320px] sm:min-h-[420px] md:min-h-[480px] w-full flex items-center justify-center mt-6 lg:mt-0"
          variants={cardsVariants}
        >
          {/* Back Card */}
          <motion.img
            src={imageUrl2}
            alt="Chata Skalnička interiér obývačky s krbom"
            variants={cardItemVariants}
            whileHover={{ y: -10, rotate: -5, transition: { duration: 0.3 } }}
            className="absolute h-48 sm:h-64 md:h-80 lg:h-96 w-4/5 max-w-[420px] rounded-2xl shadow-2xl object-cover transform rotate-[-6deg] translate-x-8 sm:translate-x-16 border-4 border-background/80"
          />
          {/* Front Card */}
          <motion.img
            src={imageUrl1}
            alt="Chata Skalnička exteriér v Studenej doline"
            variants={cardItemVariants}
            whileHover={{ y: -10, rotate: 5, transition: { duration: 0.3 } }}
            className="absolute h-48 sm:h-64 md:h-80 lg:h-96 w-4/5 max-w-[420px] rounded-2xl shadow-2xl object-cover transform rotate-[6deg] -translate-x-8 sm:-translate-x-12 border-4 border-background/80"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default FinancialHero;
