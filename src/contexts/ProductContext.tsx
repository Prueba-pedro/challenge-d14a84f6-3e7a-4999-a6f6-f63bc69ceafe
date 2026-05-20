import React, { FC } from 'react';
import { ProductProvider } from './contexts/ProductContext';
import { ProductCatalog } from './components/ProductCatalog';

const App: FC = () => {
  return (
    <ProductProvider>
      <ProductCatalog />
    </ProductProvider>
  );
};

export default App;