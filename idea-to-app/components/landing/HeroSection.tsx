import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';
import { ROUTES } from '../../lib/constants';

const HeroSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative isolate px-6 pt-14 lg:px-8">
      <div className="mx-auto max-w-2xl py-20 sm:py-24 lg:py-32 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
          Turn Your Ideas Into Reality
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
          From concept to launch, we bring your website, app, or AI tool ideas to life.
          Submit your vision, track progress, and get your finished product with ease.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button
            onClick={() => navigate(ROUTES.DASHBOARD)}
            size="lg"
            variant="primary"
          >
            Request a Project
          </Button>
          <Button
            onClick={() => navigate(ROUTES.CONTACT)}
            size="lg"
            variant="ghost"
          >
            Learn more <span aria-hidden="true">→</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;