import React from 'react';
import Card from '../ui/Card';
import { LightBulbIcon, CodeBracketIcon, SparklesIcon } from '@heroicons/react/24/outline';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <Card className="flex flex-col items-center text-center p-6 bg-indigo-50 dark:bg-gray-700">
    <div className="p-3 rounded-full bg-indigo-100 dark:bg-indigo-600 text-indigo-600 dark:text-white mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
    <p className="text-gray-600 dark:text-gray-300">{description}</p>
  </Card>
);

const FeatureCards: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <FeatureCard
          icon={<LightBulbIcon className="h-6 w-6" />}
          title="Submit Your Idea"
          description="Have a brilliant concept? Easily submit your detailed project idea through our intuitive platform."
        />
        <FeatureCard
          icon={<CodeBracketIcon className="h-6 w-6" />}
          title="We Build It"
          description="Our expert team (or AI!) takes your idea from design to development, keeping you updated every step of the way."
        />
        <FeatureCard
          icon={<SparklesIcon className="h-6 w-6" />}
          title="Get Your App"
          description="Receive your completed project, ready for launch. Download files, access live links, and share with the world."
        />
      </div>
    </div>
  );
};

export default FeatureCards;