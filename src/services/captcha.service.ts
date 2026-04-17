import apiClient from '@/lib/api/client';

// API base URL - use environment variable or fallback
const API_BASE_URL = typeof window !== 'undefined'
  ? (window as any).NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8055/uif-online/api/v1'
  : process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8055/uif-online/api/v1';

/**
 * Captcha response from backend
 */
export interface CaptchaResponse {
  captchaId: string;
  imageBase64: string; // Base64 PNG image
  audioBase64?: string; // Base64 WAV audio
  expiresIn?: number; // Seconds until expiry
}

/**
 * Captcha validation request
 */
export interface CaptchaValidationRequest {
  captchaId: string;
  userInput: string;
}

/**
 * Captcha service for visual and audio captcha operations
 * Integrates with Spring Boot backend captcha endpoints
 */
export const captchaService = {
  /**
   * GET /api/captcha/generate
   * Generate new visual captcha
   *
   * @returns Promise<CaptchaResponse> - Captcha image data
   */
  generate: async (): Promise<CaptchaResponse> => {
    const response = await fetch(`${API_BASE_URL}/captcha/generate`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  },

  /**
   * GET /api/captcha/audio/{captchaId}
   * Get audio version of captcha
   *
   * @param captchaId - The captcha ID
   * @returns Promise<CaptchaResponse> - Captcha response with audio Base64
   */
  getAudio: async (captchaId: string): Promise<CaptchaResponse> => {
    const response = await fetch(`${API_BASE_URL}/captcha/audio/${captchaId}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  },

  /**
   * POST /api/captcha/validate
   * Validate captcha input
   *
   * @param request - Validation request with captcha ID and user input
   * @returns Promise<boolean> - True if valid, false otherwise
   */
  validate: async (request: CaptchaValidationRequest): Promise<boolean> => {
    try {
      const response = await fetch(`${API_BASE_URL}/captcha/validate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });
      return response.ok;
    } catch (error) {
      return false;
    }
  },

  /**
   * DELETE /api/captcha/{captchaId}
   * Refresh captcha (delete old, generate new)
   *
   * @param captchaId - The current captcha ID to delete
   * @returns Promise<CaptchaResponse> - New captcha data
   */
  refresh: async (captchaId: string): Promise<CaptchaResponse> => {
    try {
      await fetch(`${API_BASE_URL}/captcha/${captchaId}`, {
        method: 'DELETE',
      });
    } catch (error) {
      // Continue even if delete fails
      console.warn('Failed to delete old captcha:', error);
    }
    return captchaService.generate();
  },

  /**
   * Play audio captcha
   * Downloads audio and plays it in browser
   *
   * @param captchaId - The captcha ID
   * @returns Promise<void>
   */
  playAudio: async (captchaId: string): Promise<void> => {
    try {
      const response = await captchaService.getAudio(captchaId);

      if (!response.audioBase64) {
        throw new Error('Audio captcha not available');
      }

      // Convert Base64 to Blob
      const base64Data = response.audioBase64.split(',')[1] || response.audioBase64;
      const byteCharacters = atob(base64Data);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const audioBlob = new Blob([byteArray], { type: 'audio/wav' });

      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);

      // Clean up URL after playing
      audio.onended = () => {
        URL.revokeObjectURL(audioUrl);
      };

      await audio.play();
    } catch (error) {
      console.error('Failed to play audio captcha:', error);
      throw new Error('Unable to play audio captcha');
    }
  },

  /**
   * Download audio captcha
   * Downloads audio file to user's device
   *
   * @param captchaId - The captcha ID
   * @param filename - Optional filename (default: captcha-audio.wav)
   * @returns Promise<void>
   */
  downloadAudio: async (captchaId: string, filename: string = 'captcha-audio.wav'): Promise<void> => {
    try {
      const response = await captchaService.getAudio(captchaId);

      if (!response.audioBase64) {
        throw new Error('Audio captcha not available');
      }

      // Convert Base64 to Blob
      const base64Data = response.audioBase64.split(',')[1] || response.audioBase64;
      const byteCharacters = atob(base64Data);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const audioBlob = new Blob([byteArray], { type: 'audio/wav' });

      const audioUrl = URL.createObjectURL(audioBlob);
      const link = document.createElement('a');
      link.href = audioUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(audioUrl);
    } catch (error) {
      console.error('Failed to download audio captcha:', error);
      throw new Error('Unable to download audio captcha');
    }
  }
};

export default captchaService;
