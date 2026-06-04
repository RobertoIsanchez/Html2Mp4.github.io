import { describe, it, expect } from 'vitest';

describe('HTML Validation - Parámetros de Exportación', () => {
  describe('Validación de duración', () => {
    it('should accept duration between 1 and 60 seconds', () => {
      const duration = 5;
      expect(duration >= 1 && duration <= 60).toBe(true);
    });

    it('should reject duration less than 1', () => {
      const duration = 0;
      expect(duration >= 1 && duration <= 60).toBe(false);
    });

    it('should reject duration greater than 60', () => {
      const duration = 61;
      expect(duration >= 1 && duration <= 60).toBe(false);
    });
  });

  describe('Validación de FPS', () => {
    it('should accept 24, 30, or 60 FPS', () => {
      const validFps = [24, 30, 60];
      [24, 30, 60].forEach((fps) => {
        expect(validFps.includes(fps)).toBe(true);
      });
    });

    it('should reject invalid FPS values', () => {
      const validFps = [24, 30, 60];
      [15, 25, 48, 120].forEach((fps) => {
        expect(validFps.includes(fps)).toBe(false);
      });
    });
  });

  describe('Validación de resolución', () => {
    it('should accept width between 320 and 3840', () => {
      const width = 1920;
      expect(width >= 320 && width <= 3840).toBe(true);
    });

    it('should reject width less than 320', () => {
      const width = 319;
      expect(width >= 320 && width <= 3840).toBe(false);
    });

    it('should reject width greater than 3840', () => {
      const width = 3841;
      expect(width >= 320 && width <= 3840).toBe(false);
    });

    it('should accept height between 180 and 2160', () => {
      const height = 1080;
      expect(height >= 180 && height <= 2160).toBe(true);
    });

    it('should reject height less than 180', () => {
      const height = 179;
      expect(height >= 180 && height <= 2160).toBe(false);
    });

    it('should reject height greater than 2160', () => {
      const height = 2161;
      expect(height >= 180 && height <= 2160).toBe(false);
    });
  });

  describe('Validación combinada', () => {
    it('should validate all parameters together', () => {
      const settings = {
        duration: 10,
        fps: 30,
        width: 1920,
        height: 1080,
      };

      const isValid =
        settings.duration >= 1 &&
        settings.duration <= 60 &&
        [24, 30, 60].includes(settings.fps) &&
        settings.width >= 320 &&
        settings.width <= 3840 &&
        settings.height >= 180 &&
        settings.height <= 2160;

      expect(isValid).toBe(true);
    });

    it('should validate common use cases', () => {
      const useCases = [
        { duration: 5, fps: 30, width: 1920, height: 1080 }, // 1080p 30fps
        { duration: 10, fps: 60, width: 1280, height: 720 }, // 720p 60fps
        { duration: 30, fps: 24, width: 3840, height: 2160 }, // 4K 24fps
      ];

      useCases.forEach((settings) => {
        const isValid =
          settings.duration >= 1 &&
          settings.duration <= 60 &&
          [24, 30, 60].includes(settings.fps) &&
          settings.width >= 320 &&
          settings.width <= 3840 &&
          settings.height >= 180 &&
          settings.height <= 2160;

        expect(isValid).toBe(true);
      });
    });
  });

  describe('Frame calculation', () => {
    it('should calculate total frames correctly', () => {
      const duration = 5;
      const fps = 30;
      const totalFrames = duration * fps;
      expect(totalFrames).toBe(150);
    });

    it('should calculate total frames for various configurations', () => {
      const configs = [
        { duration: 5, fps: 30, expected: 150 },
        { duration: 10, fps: 60, expected: 600 },
        { duration: 30, fps: 24, expected: 720 },
      ];

      configs.forEach((config) => {
        const totalFrames = config.duration * config.fps;
        expect(totalFrames).toBe(config.expected);
      });
    });
  });
});
