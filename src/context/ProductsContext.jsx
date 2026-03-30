import React, { createContext, useContext, useState, useEffect } from 'react';
import Papa from 'papaparse';

const ProductsContext = createContext(null);

export const useProducts = () => {
  const context = useContext(ProductsContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductsProvider');
  }
  return context;
};

// Replace this with the URL from the user
const GOOGLE_SHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQIWDcUS-CAp7__8VM73FqYwYeqgtkQz8wstb-Is1jaovxtp_V8ucGcMXDAp3aA_XSzepgZGyjsbX48/pub?output=csv';

export const ProductsProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        
        // Use a unique cache-busting parameter to bypass some caching
        const fetchUrl = `${GOOGLE_SHEET_CSV_URL}&t=${new Date().getTime()}`;
        
        Papa.parse(fetchUrl, {
          download: true,
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            if (results.errors.length > 0) {
              console.error('Errors parsing CSV:', results.errors);
            }
            
            const rawData = results.data;
            const formattedProducts = rawData.map(row => {
              const product = {};
              
              for (const [key, value] of Object.entries(row)) {
                // Determine how to parse based on the key
                let parsedValue = value;
                
                // Handle empty strings as null for optional fields
                if (value === '' && (key === 'originalPrice')) {
                  parsedValue = null;
                } 
                else if (key === 'price' || key === 'originalPrice') {
                  parsedValue = Number(value);
                } 
                else if (key === 'isNew') {
                  parsedValue = value.toLowerCase() === 'true';
                } 
                else if (key === 'sizes' || key === 'images') {
                  // Split by comma and clean whitespace
                  parsedValue = value ? value.split(',').map(item => item.trim()).filter(Boolean) : [];
                } 
                else if (key === 'barcodes') {
                  parsedValue = value ? value.split(',').map(item => Number(item.trim())).filter(n => !isNaN(n)) : [];
                }
                
                product[key] = parsedValue;
              }
              
              return product;
            });
            
            setProducts(formattedProducts);
            setLoading(false);
          },
          error: (err) => {
            console.error('Network Error reading CSV:', err);
            setError(err.message);
            setLoading(false);
          }
        });
      } catch (err) {
        console.error('Error in fetching products:', err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <ProductsContext.Provider value={{ products, loading, error }}>
      {children}
    </ProductsContext.Provider>
  );
};
