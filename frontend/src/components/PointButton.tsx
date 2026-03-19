import React, { useState } from 'react';

interface PointButtonProps {
  /** 积分值，正数为加分，负数为扣分 */
  points: number;
  /** 积分原因 */
  reason: string;
  /** 点击回调函数 */
  onClick?: (points: number, reason: string) => void;
  /** 是否禁用 */
  disabled?: boolean;
  /** 自定义样式类名 */
  className?: string;
  /** 是否显示原因文本 */
  showReason?: boolean;
  /** 自定义尺寸 */
  size?: 'sm' | 'md' | 'lg';
}

export const PointButton: React.FC<PointButtonProps> = ({
  points,
  reason,
  onClick,
  disabled = false,
  className = '',
  showReason = true,
  size = 'md',
}) => {
  const [isAnimating, setIsAnimating] = useState(false);

  const isPositive = points >= 0;
  const pointText = isPositive ? `+${points}` : `${points}`;

  // 根据积分正负设置样式
  const colorClass = isPositive 
    ? 'bg-green-500 hover:bg-green-600 text-white' 
    : 'bg-red-500 hover:bg-red-600 text-white';
  
  const disabledClass = 'bg-gray-300 text-gray-500 cursor-not-allowed hover:bg-gray-300';

  // 尺寸映射
  const sizeClasses = {
    sm: {
      button: 'px-2 py-1 text-sm',
      reason: 'text-xs',
    },
    md: {
      button: 'px-3 py-2 text-base',
      reason: 'text-sm',
    },
    lg: {
      button: 'px-4 py-3 text-lg',
      reason: 'text-base',
    },
  };

  const handleClick = () => {
    if (disabled || !onClick) return;
    
    setIsAnimating(true);
    onClick(points, reason);
    
    // 动画结束后重置状态
    setTimeout(() => {
      setIsAnimating(false);
    }, 300);
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={`
        relative overflow-hidden
        font-bold rounded-lg
        transition-all duration-200
        transform
        ${disabled ? disabledClass : colorClass}
        ${sizeClasses[size].button}
        ${isAnimating ? 'scale-95' : 'scale-100 hover:scale-105'}
        ${className}
      `}
      style={{
        animation: isAnimating ? 'pointButtonPulse 0.3s ease-in-out' : 'none',
      }}
    >
      {/* 点击动画效果层 */}
      {isAnimating && (
        <span
          className="absolute inset-0 rounded-lg"
          style={{
            background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 70%)',
            animation: 'pointButtonRipple 0.3s ease-out',
          }}
        />
      )}
      
      {/* 按钮内容 */}
      <span className="relative z-10 flex flex-col items-center">
        <span className="font-bold">{pointText}</span>
        {showReason && (
          <span className={`opacity-90 ${sizeClasses[size].reason} mt-0.5`}>
            {reason}
          </span>
        )}
      </span>

      {/* 内联样式定义动画 */}
      <style>{`
        @keyframes pointButtonPulse {
          0% {
            transform: scale(1);
          }
          50% {
            transform: scale(0.95);
          }
          100% {
            transform: scale(1);
          }
        }
        
        @keyframes pointButtonRipple {
          0% {
            transform: scale(0);
            opacity: 1;
          }
          100% {
            transform: scale(2);
            opacity: 0;
          }
        }
      `}</style>
    </button>
  );
};

export default PointButton;
