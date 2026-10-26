import React from "react"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'secondary' | 'ghost'
}

export const Button = React.forwardRef<
  HTMLButtonElement,
  ButtonProps
>(({ className = "", variant = "default", children, ...props }, ref) => {
  let base = "inline-flex items-center justify-center "
  let base2 = "rounded-md text-sm font-medium px-4 py-2 cursor-pointer transition-colors"
  
  let st = "bg-blue-600 text-white hover:bg-blue-700"
  if (variant === 'outline') {
    st = "border border-gray-700 bg-transparent text-slate-200 hover:bg-white/5"
  } else if (variant === 'secondary') {
    st = "bg-gray-800 text-gray-200 hover:bg-gray-700"
  } else if (variant === 'ghost') {
    st = "bg-transparent text-slate-300 hover:bg-white/5 hover:text-white"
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
