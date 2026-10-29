import classNames from '../../utils/classNames'

export default function Card({ children, className = '' }) {
  return <div className={classNames('rounded-2xl border border-slate-200/80 bg-white shadow-[0_16px_38px_rgba(15,23,42,0.06)]', className)}>{children}</div>
}
