import { useState } from 'react';
import { Check } from 'lucide-react';

export function Checkbox({ 
  id, 
  checked = false, 
  onCheckedChange, 
  className = "",
  disabled = false,
  ...props 
}) {
  const [isChecked, setIsChecked] = useState(checked);

  const handleChange = (e) => {
    const newChecked = e.target.checked;
    setIsChecked(newChecked);
    if (onCheckedChange) {
      onCheckedChange(newChecked);
    }
  };

  return (
    <div className="relative">
      <input
        id={id}
        type="checkbox"
        checked={checked !== undefined ? checked : isChecked}
        onChange={handleChange}
        disabled={disabled}
        className="sr-only"
        {...props}
      />
      <label
        htmlFor={id}
        className={`
          inline-flex items-center justify-center
          w-4 h-4 border border-gray-300 rounded
          cursor-pointer transition-colors
          ${checked || isChecked 
            ? 'bg-blue-600 border-blue-600 text-white' 
            : 'bg-white hover:bg-gray-50'
          }
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
          ${className}
        `}
      >
        {(checked || isChecked) && (
          <Check className="w-3 h-3" />
        )}
      </label>
    </div>
  );
}