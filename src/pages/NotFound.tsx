import { Button, makeStyles, Title1, Text, tokens } from "@fluentui/react-components"
import { Link } from "react-router-dom"

const useStyles = makeStyles({
  page: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "60vh",
    gap: tokens.spacingVerticalL,
    textAlign: "center",
  },
})

export function NotFound() {
  const styles = useStyles()
  return (
    <div className={styles.page} role="main">
      <Title1>Page not found</Title1>
      <Text as="p">This module is coming in a future phase.</Text>
      <Button as={Link as unknown as "button"} appearance="primary"
        // @ts-expect-error react-router Link
        to="/">
        Return to Dashboard
      </Button>
    </div>
  )
}
