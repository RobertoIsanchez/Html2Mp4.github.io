import { describe, it, expect } from 'vitest';

// Función de validación extraída para testing
const validateSettings = (settings: {
  duration: number;
  fps: number;
  width: number;
  height: number;
}): string | null => {
  if (settings.duration < 1 || settings.duration > 60) {
    return 'Duration must be between 1 and 60 seconds';
  }
  if (![24, 30, 60].includes(settings.fps)) {
    return 'FPS must be 24, 30, or 60';
  }
  if (settings.width < 320 || settings.width > 3840) {
    return 'Width must be between 320 and 3840 pixels';
  }
  if (settings.height < 180 || settings.height > 2160) {
    return 'Height must be between 180 and 2160 pixels';
  }
  return null;
};

describe('ExportPanel Settings Validation', () => {
  describe('Duration validation', () => {
    it('should accept duration between 1 and 60 seconds', () => {
      const result = validateSettings({
        duration: 5,
        fps: 30,
        width: 1280,
        height: 720,
      });
      expect(result).toBeNull();
    });

    it('should reject duration less than 1', () => {
      const result = validateSettings({
        duration: 0,
        fps: 30,
        width: 1280,
        height: 720,
      });
      expect(result).toBe('Duration must be between 1 and 60 seconds');
    });

    it('should reject duration greater than 60', () => {
      const result = validateSettings({
        duration: 61,
        fps: 30,
        width: 1280,
        height: 720,
      });
      expect(result).toBe('Duration must be between 1 and 60 seconds');
    });

    it('should accept boundary values', () => {
      expect(
        validateSettings({
          duration: 1,
          fps: 30,
          width: 1280,
          height: 720,
        })
      ).toBeNull();

      expect(
        validateSettings({
          duration: 60,
          fps: 30,
          width: 1280,
          height: 720,
        })
      ).toBeNull();
    });
  });

  describe('FPS validation', () => {
    it('should accept 24, 30, or 60 FPS', () => {
      [24, 30, 60].forEach((fps) => {
        const result = validateSettings({
          duration: 5,
          fps,
          width: 1280,
          height: 720,
        });
        expect(result).toBeNull();
      });
    });

    it('should reject invalid FPS values', () => {
      [15, 25, 48, 120].forEach((fps) => {
        const result = validateSettings({
          duration: 5,
          fps,
          width: 1280,
          height: 720,
        });
        expect(result).toBe('FPS must be 24, 30, or 60');
      });
    });
  });

  describe('Resolution validation', () => {
    it('should accept width between 320 and 3840', () => {
      const result = validateSettings({
        duration: 5,
        fps: 30,
        width: 1920,
        height: 720,
      });
      expect(result).toBeNull();
    });

    it('should reject width out of range', () => {
      expect(
        validateSettings({
          duration: 5,
          fps: 30,
          width: 319,
          height: 720,
        })
      ).toBe('Width must be between 320 and 3840 pixels');

      expect(
        validateSettings({
          duration: 5,
          fps: 30,
          width: 3841,
          height: 720,
        })
      ).toBe('Width must be between 320 and 3840 pixels');
    });

    it('should accept height between 180 and 2160', () => {
      const result = validateSettings({
        duration: 5,
        fps: 30,
        width: 1280,
        height: 1080,
      });
      expect(result).toBeNull();
    });

    it('should reject height out of range', () => {
      expect(
        validateSettings({
          duration: 5,
          fps: 30,
          width: 1280,
          height: 179,
        })
      ).toBe('Height must be between 180 and 2160 pixels');

      expect(
        validateSettings({
          duration: 5,
          fps: 30,
          width: 1280,
          height: 2161,
        })
      ).toBe('Height must be between 180 and 2160 pixels');
    });

    it('should accept boundary resolution values', () => {
      expect(
        validateSettings({
          duration: 5,
          fps: 30,
          width: 320,
          height: 180,
        })
      ).toBeNull();

      expect(
        validateSettings({
          duration: 5,
          fps: 30,
          width: 3840,
          height: 2160,
        })
      ).toBeNull();
    });
  });

  describe('Combined validation', () => {
    it('should validate all parameters together', () => {
      const validSettings = {
        duration: 10,
        fps: 30,
        width: 1920,
        height: 1080,
      };
      expect(validateSettings(validSettings)).toBeNull();
    });

    it('should return first validation error', () => {
      const invalidSettings = {
        duration: 0,
        fps: 15,
        width: 1920,
        height: 1080,
      };
      expect(validateSettings(invalidSettings)).toBe(
        'Duration must be between 1 and 60 seconds'
      );
    });

    it('should handle multiple invalid parameters', () => {
      const invalidSettings = {
        duration: 100,
        fps: 45,
        width: 100,
        height: 100,
      };
      expect(validateSettings(invalidSettings)).toBe(
        'Duration must be between 1 and 60 seconds'
      );
    });
  });

  describe('Common use cases', () => {
    it('should accept 1080p 30fps 5 second animation', () => {
      expect(
        validateSettings({
          duration: 5,
          fps: 30,
          width: 1920,
          height: 1080,
        })
      ).toBeNull();
    });

    it('should accept 720p 60fps 10 second animation', () => {
      expect(
        validateSettings({
          duration: 10,
          fps: 60,
          width: 1280,
          height: 720,
        })
      ).toBeNull();
    });

    it('should accept 4K 24fps 30 second animation', () => {
      expect(
        validateSettings({
          duration: 30,
          fps: 24,
          width: 3840,
          height: 2160,
        })
      ).toBeNull();
    });
  });
});
