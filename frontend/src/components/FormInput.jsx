import { forwardRef } from 'react'
import { clsx } from 'clsx'

const FormInput = forwardRef(({ 
  label, 
  error, 
  className = '', 
  required = false,
  ...props 
}, ref) => {
  return (
    <div className="form-group">
      {label && (
        <label className="form-label text-amber-800 font-medium">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <input
        ref={ref}
        className={clsx('form-input border-2 border-amber-200 focus:border-amber-400 focus:ring-amber-400 rounded-xl bg-amber-50/30', className, {
          'border-red-500': error,
          'border-amber-200': !error
        })}
        {...props}
      />
      {error && (
        <p className="form-error text-red-600 text-sm mt-1">{error}</p>
      )}
    </div>
  )
})

FormInput.displayName = 'FormInput'

export default FormInput
