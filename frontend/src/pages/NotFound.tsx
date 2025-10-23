import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <EmptyState
        title="404 - Página não encontrada"
        description="A página que você está procurando não existe ou foi movida."
        action={
          <Link to="/">
            <Button icon={<Home className="w-4 h-4" />}>
              Voltar para o Dashboard
            </Button>
          </Link>
        }
      />
    </div>
  );
};

export default NotFound;
