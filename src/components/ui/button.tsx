import React from "react"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'secondary'
}

export const Button = React.forwardRef<
  HTMLButtonElement,
  ButtonProps
>(({ className = "", variant = "default", children, ...props }, ref) => {
  let base = "inline-flex items-center justify-center "
  let base2 = "rounded-md text-sm font-medium px-4 py-2"
  
  let st = "bg-blue-600 text-white"
  if (variant === 'outline') {
    st = "border border-gray-300 bg-transparent"
  } else if (variant === 'secondary') {
    st = "bg-gray-200 text-gray-800"
  }

  return (
    <button
      ref={ref}
      className={`${base}${base2} ${st} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
})

Button.displayName = "Button"
export const buttonVariants = () => ""
