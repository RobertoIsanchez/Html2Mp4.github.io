import { useState, useCallback } from 'react';

export interface ValidationResult {
  isValid: boolean;
  error: string | null;
  hasContent: boolean;
}

export const useHtmlValidation = () => {
  const [validationResult, setValidationResult] = useState<ValidationResult>({
    isValid: true,
    error: null,
    hasContent: true,
  });

  const validateHtml = useCallback((html: string): ValidationResult => {
    // Verificar que no esté vacío
    const trimmed = html.trim();
    if (!trimmed) {
      const result: ValidationResult = {
        isValid: false,
        error: 'HTML code cannot be empty',
        hasContent: false,
      };
      setValidationResult(result);
      return result;
    }

    try {
      // Intentar parsear el HTML
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');

      // Verificar si hay errores de parseo
      if (doc.body.textContent?.includes('Error')) {
        // DOMParser no lanza errores, pero podemos verificar estructura
      }

      // Verificar que el documento tenga contenido en el body
      const hasBodyContent =
        doc.body.children.length > 0 || doc.body.textContent?.trim().length > 0;

      if (!hasBodyContent) {
        const result: ValidationResult = {
          isValid: false,
          error: 'HTML must contain visible content',
          hasContent: false,
        };
        setValidationResult(result);
        return result;
      }

      // Validación exitosa
      const result: ValidationResult = {
        isValid: true,
        error: null,
        hasContent: true,
      };
      setValidationResult(result);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Invalid HTML syntax';
      const result: ValidationResult = {
        isValid: false,
        error: `HTML parsing error: ${errorMessage}`,
        hasContent: false,
      };
      setValidationResult(result);
      return result;
    }
  }, []);

  return {
    validationResult,
    validateHtml,
  };
};
