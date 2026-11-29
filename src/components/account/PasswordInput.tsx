import { Button, Input, type InputProps } from "@fluentui/react-components"
import { Eye20Regular, EyeOff20Regular } from "@fluentui/react-icons"
import { useState } from "react"

// Password field with a Show / Hide button
export function PasswordInput(props: Omit<InputProps, "type" | "contentAfter">) {
  const [visible, setVisible] = useState(false)
  return (
    <Input
      {...props}
      type={visible ? "text" : "password"}
      contentAfter={
        <Button
          appearance="transparent"
          size="small"
          icon={visible ? <EyeOff20Regular /> : <Eye20Regular />}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          onClick={() => setVisible((v) => !v)}
        />
      }
    />
  )
}
