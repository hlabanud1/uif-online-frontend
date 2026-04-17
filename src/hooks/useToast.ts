import { toast as reactToast, ToastOptions } from 'react-toastify';

type ToastType = 'success' | 'error' | 'info' | 'warning';

const defaultOptions: ToastOptions = {
  position: 'top-right',
  autoClose: 5000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
};

export const useToast = () => {
  const toast = (message: string, type: ToastType = 'info', options?: ToastOptions) => {
    const toastOptions = { ...defaultOptions, ...options };

    switch (type) {
      case 'success':
        reactToast.success(message, toastOptions);
        break;
      case 'error':
        reactToast.error(message, toastOptions);
        break;
      case 'warning':
        reactToast.warning(message, toastOptions);
        break;
      case 'info':
      default:
        reactToast.info(message, toastOptions);
    }
  };

  return {
    toast,
    success: (message: string, options?: ToastOptions) => toast(message, 'success', options),
    error: (message: string, options?: ToastOptions) => toast(message, 'error', options),
    warning: (message: string, options?: ToastOptions) => toast(message, 'warning', options),
    info: (message: string, options?: ToastOptions) => toast(message, 'info', options),
  };
};
