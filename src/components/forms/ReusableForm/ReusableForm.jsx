import React from 'react';
import { useForm } from 'react-hook-form';
import styles from './ReusableForm.module.css';

const ReusableForm = ({ 
  fields, 
  onSubmit, 
  submitButtonText = "Сохранить",
  defaultValues = {} 
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm({ defaultValues });

  const handleFormSubmit = async (data) => {
    try {
      await onSubmit(data);
      reset(); // Сброс формы после успешной отправки
    } catch (error) {
      console.error('Ошибка при отправке формы:', error);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(handleFormSubmit)}>
      {fields.map((field) => (
        <div className={styles.formField} key={field.name}>
          <label htmlFor={field.name}>
            {field.label}
            {field.required && <span className={styles.required}> *</span>}
          </label>
          
          {field.type === 'select' ? (
            <select
              id={field.name}
              {...register(field.name, {
                required: field.required ? `${field.label} обязателен` : false,
                ...field.validation
              })}
              className={errors[field.name] ? styles.error : ''}
            >
              <option value="">{field.placeholder || 'Выберите значение'}</option>
              {field.options?.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          ) : field.type === 'textarea' ? (
            <textarea
              id={field.name}
              {...register(field.name, {
                required: field.required ? `${field.label} обязателен` : false,
                ...field.validation
              })}
              placeholder={field.placeholder}
              className={errors[field.name] ? styles.error : ''}
            />
          ) : (
            <input
              id={field.name}
              type={field.type || 'text'}
              {...register(field.name, {
                required: field.required ? `${field.label} обязателен` : false,
                ...field.validation
              })}
              placeholder={field.placeholder}
              className={errors[field.name] ? styles.error : ''}
            />
          )}
          
          {errors[field.name] && (
            <span className={styles.errorMessage}>
              {errors[field.name].message}
            </span>
          )}
        </div>
      ))}
      
      <button 
        type="submit" 
        className={styles.submitButton}
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Отправка...' : submitButtonText}
      </button>
    </form>
  );
};

export default ReusableForm;