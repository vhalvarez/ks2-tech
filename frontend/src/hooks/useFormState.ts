import { useState } from 'react';

export const useFormState = <T extends Record<string, unknown>>(initialState: T) => {
  const [form, setForm] = useState<T>(initialState);
  const [loading, setLoading] = useState(false);

  const updateField = <K extends keyof T>(key: K) => (value: T[K]) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const handleChange = (key: keyof T, value: T[keyof T]) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const reset = () => {
    setForm(initialState);
  };

  const handleSubmit = async (
    onSubmit: (data: T) => Promise<void>,
    onSuccess?: () => void
  ) => {
    return async (event: React.FormEvent) => {
      event.preventDefault();
      setLoading(true);
      try {
        await onSubmit(form);
        if (onSuccess) {
          onSuccess();
        } else {
          reset();
        }
      } finally {
        setLoading(false);
      }
    };
  };

  return {
    form,
    loading,
    setForm,
    updateField,
    handleChange,
    reset,
    handleSubmit,
    setLoading
  };
};
