# Prompt para Mejorar el Codigo Base

Copia y pega el siguiente contenido completo en un asistente de IA (Claude, ChatGPT, etc.)
para obtener un ZIP con el proyecto corregido y listo para compilar.

---

```
Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Exportación en ZIP
Empaqueta todos los archivos en un único archivo ZIP descargable respetando exactamente
la estructura de rutas indicada por los marcadores.
El ZIP debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: El ZIP debe estar listo para descargar al finalizar. No preguntes si el usuario
quiere generarlo. Simplemente genera el archivo y proporciona el enlace de descarga; No debes desplegar en el chat el resumen de lo que arreglaste al Zip, solo entregalo.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación o descripciones sin código, genera los archivos
correspondientes sin aplicar análisis de compilación
No agregues texto después del enlace de descarga del ZIP
No preguntes si el usuario quiere el ZIP: simplemente generalo siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(<App />, document.getElementById('root'));
// === ARCHIVO: src/index.tsx ===
import React, { createContext, useContext, useState } from 'react';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductService } from './services/productService';

type Product = {
  name: string;
  price: number;
  stock: number;
  category: string;
};

type ProductContextType = {
  products: Product[];
  addProduct: (product: Product) => void;
};

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);

  const addProduct = (product: Product) => {
    setProducts((prevProducts) => [...prevProducts, product]);
  };

  return (
    <ProductContext.Provider value={{ products, addProduct }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProductContext = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProductContext must be used within a ProductProvider');
  }
  return context;
};
// === ARCHIVO: src/contexts/ProductContext.tsx ===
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
// === ARCHIVO: src/App.tsx ===
import React, { FC } from 'react';
import { useProductContext } from '../contexts/ProductContext';
import { ProductService } from '../services/productService';
import { validateProduct } from '../utils/validation';

type ProductCatalogProps = {};

export const ProductCatalog: FC<ProductCatalogProps> = () => {
  const { products, addProduct } = useProductContext();
  const [newProduct, setNewProduct] = React.useState<string>("");
  const [newPrice, setNewPrice] = React.useState<number>(0);
  const [newStock, setNewStock] = React.useState<number>(0);
  const [newCategory, setNewCategory] = React.useState<string>("");

  const handleAddProduct = () => {
    if (validateProduct(newProduct, newPrice, newStock)) {
      addProduct({
        name: newProduct,
        price: newPrice,
        stock: newStock,
        category: newCategory,
      });
      setNewProduct("");
      setNewPrice(0);
      setNewStock(0);
      setNewCategory("");
    }
  };

  return (
    <div>
      <h1>Product Catalog</h1>
      <input
        type="text"
        value={newProduct}
        onChange={(e) => setNewProduct(e.target.value)}
        placeholder="Product Name"
      />
      <input
        type="number"
        value={newPrice}
        onChange={(e) => setNewPrice(Number(e.target.value))}
        placeholder="Product Price"
      />
      <input
        type="number"
        value={newStock}
        onChange={(e) => setNewStock(Number(e.target.value))}
        placeholder="Product Stock"
      />
      <input
        type="text"
        value={newCategory}
        onChange={(e) => setNewCategory(e.target.value)}
        placeholder="Product Category"
      />
      <button onClick={handleAddProduct}>Add Product</button>
      <ul>
        {products.map((product, index) => (
          <li key={index}>
            {product.name} - ${product.price} - Stock: {product.stock} - Category: {product.category}
          </li>
        ))}
      </ul>
    </div>
  );
};
// === ARCHIVO: src/components/ProductCatalog.tsx ===
import axios from 'axios';

export const productService = {
  async getProductDetails(productId: string) {
    try {
      const response = await axios.get(`https://api.example.com/products/${productId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching product details:', error);
      throw error;
    }
  },
};
// === ARCHIVO: src/services/productService.ts ===
export const validateProduct = (name: string, price: number, stock: number): boolean => {
  if (name === '' || price <= 0 || stock < 0) {
    return false;
  }
  return true;
};
// === ARCHIVO: src/utils/validation.ts ===
import { render, screen } from '@testing-library/react';
import { App } from '../App';

describe('ProductCatalog Component', () => {
  test('renders ProductCatalog component', () => {
    render(<App />);
    const linkElement = screen.getByText(/Product Catalog/i);
    expect(linkElement).toBeInTheDocument();
  });

  test('adds a product to the catalog', () => {
    render(<App />);
    const nameInput = screen.getByPlaceholderText('Product Name');
    const priceInput = screen.getByPlaceholderText('Product Price');
    const stockInput = screen.getByPlaceholderText('Product Stock');
    const categoryInput = screen.getByPlaceholderText('Product Category');
    const addButton = screen.getByText('Add Product');

    fireEvent.change(nameInput, { target: { value: 'Test Product' } });
    fireEvent.change(priceInput, { target: { value: 10 } });
    fireEvent.change(stockInput, { target: { value: 10 } });
    fireEvent.change(categoryInput, { target: { value: 'Test Category' } });
    fireEvent.click(addButton);

    expect(screen.getByText('Test Product')).toBeInTheDocument();
  });

  test('does not add a product with invalid data', () => {
    render(<App />);
    const nameInput = screen.getByPlaceholderText('Product Name');
    const priceInput = screen.getByPlaceholderText('Product Price');
    const stockInput = screen.getByPlaceholderText('Product Stock');
    const addButton = screen.getByText('Add Product');

    fireEvent.change(nameInput, { target: { value: '' } });
    fireEvent.change(priceInput, { target: { value: -1 } });
    fireEvent.change(stockInput, { target: { value: -1 } });
    fireEvent.click(addButton);

    expect(screen.queryByText('Test Product')).not.toBeInTheDocument();
  });
});
// === ARCHIVO: src/tests/productCatalog.test.tsx ===
import { productService } from '../services/productService';
import { render, screen } from '@testing-library/react';
import { App } from '../App';

describe('ProductService', () => {
  test('fetches product details', async () => {
    render(<App />);
    const productId = '1';
    const productDetails = await productService.getProductDetails(productId);
    expect(productDetails).toBeDefined();
  });

  test('handles errors when fetching product details', async () => {
    render(<App />);
    const productId = 'non-existent';
    await expect(productService.getProductDetails(productId)).rejects.toThrow();
  });
});
// === ARCHIVO: src/tests/productService.test.ts ===
import { validateProduct } from '../utils/validation';

describe('Validation Utils', () => {
  test('validates product correctly', () => {
    expect(validateProduct('Test Product', 10, 10)).toBe(true);
    expect(validateProduct('', 10, 10)).toBe(false);
    expect(validateProduct('Test Product', -1, 10)).toBe(false);
    expect(validateProduct('Test Product', 10, -1)).toBe(false);
  });
});
// === ARCHIVO: src/tests/validation.test.ts ===

```
