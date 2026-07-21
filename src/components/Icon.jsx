import {
  Code2,
  Globe,
  LayoutDashboard,
  Workflow,
  Zap,
  Lightbulb,
  Boxes,
  CalendarCheck,
  ReceiptText,
  Coffee,
  PenTool,
  Rocket,
  Receipt,
  Monitor,
} from 'lucide-react'

const icons = {
  Code2,
  Globe,
  LayoutDashboard,
  Workflow,
  Zap,
  Lightbulb,
  Boxes,
  CalendarCheck,
  ReceiptText,
  Coffee,
  PenTool,
  Rocket,
  Receipt,
  Monitor,
}

export function Icon({ name, ...props }) {
  const Component = icons[name] || Code2
  return <Component {...props} />
}
