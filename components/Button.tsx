import Image from "next/image";

type ButtonProps = {
  type: 'button' | 'submit';
  title: string;
  icon?: string;
  variant: 'btn_primary' | 'btn_secondary' | 'btn_accent' | 'btn_outline' | 'btn_white' | 'btn_dark';
  full?: boolean;
}

const Button = ({ type, title, icon, variant, full }: ButtonProps) => {
  return (
    <button
      className={`flexCenter gap-3 rounded-xl border transition-all duration-300 hover:scale-105 ${
        variant === 'btn_primary' && 'btn_primary'
      } ${
        variant === 'btn_secondary' && 'btn_secondary'
      } ${
        variant === 'btn_accent' && 'btn_accent'
      } ${
        variant === 'btn_outline' && 'btn_outline'
      } ${
        variant === 'btn_white' && 'btn_white'
      } ${
        variant === 'btn_dark' && 'btn_dark'
      } ${
        full && 'w-full'
      }`}
      type={type}
    >
      {icon && <Image src={icon} alt={title} width={24} height={24} />}
      <label className="bold-16 whitespace-nowrap cursor-pointer">{title}</label>
    </button>
  )
}

export default Button