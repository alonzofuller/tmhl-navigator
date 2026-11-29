import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  Badge,
  Body1,
  Button,
  Input,
  Label,
  MessageBar,
  MessageBarBody,
  Select,
  Subtitle1,
  Textarea,
  Title1,
  tokens,
} from "@fluentui/react-components"
import {
  ArrowLeft24Regular,
  Copy24Regular,
  DocumentText24Regular,
  Link24Regular,
  Print24Regular,
} from "@fluentui/react-icons"
import { useCallback, useMemo, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { DOCUMENT_CATALOG, type DocumentField } from "../../data/documents"

function renderTemplate(body: string, values: Record<string, string>): string {
  return body.replace(/\{\{(\w+)\}\}/g, (_, key: string) => values[key] ?? `[${key}]`)
}

function FieldInput({
  field,
  value,
  onChange,
}: {
  field: DocumentField
  value: string
  onChange: (v: string) => void
}) {
  if (field.type === "textarea") {
    return (
      <div style={{ marginBottom: 16 }}>
        <Label htmlFor={field.id} required={field.required} style={{ display: "block", marginBottom: 4, fontWeight: 600, fontSize: 13 }}>
          {field.label}
        </Label>
        <Textarea
          id={field.id}
          placeholder={field.placeholder}
          value={value}
          onChange={(_, d) => onChange(d.value)}
          style={{ width: "100%", minHeight: 80 }}
        />
      </div>
    )
  }
  if (field.type === "select" && field.options) {
    return (
      <div style={{ marginBottom: 16 }}>
        <Label htmlFor={field.id} required={field.required} style={{ display: "block", marginBottom: 4, fontWeight: 600, fontSize: 13 }}>
          {field.label}
        </Label>
        <Select
          id={field.id}
          value={value}
          onChange={(_, d) => onChange(d.value)}
        >
          <option value="">— Select —</option>
          {field.options.map((o) => <option key={o} value={o}>{o}</option>)}
        </Select>
      </div>
    )
  }
  return (
    <div style={{ marginBottom: 16 }}>
      <Label htmlFor={field.id} required={field.required} style={{ display: "block", marginBottom: 4, fontWeight: 600, fontSize: 13 }}>
        {field.label}
      </Label>
      <Input
        id={field.id}
        type={field.type === "date" ? "date" : "text"}
        placeholder={field.placeholder}
        value={value}
        onChange={(_, d) => onChange(d.value)}
        style={{ width: "100%" }}
      />
    </div>
  )
}

export default function DocumentViewerPage() {
  const { docId } = useParams<{ docId: string }>()
  const doc = DOCUMENT_CATALOG.find((d) => d.id === docId)
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({})
  const [copyConfirm, setCopyConfirm] = useState(false)

  const rendered = useMemo(() => {
    if (!doc?.templateBody) return ""
    return renderTemplate(doc.templateBody, fieldValues)
  }, [doc, fieldValues])

  const handleFieldChange = useCallback((id: string, v: string) => {
    setFieldValues((prev) => ({ ...prev, [id]: v }))
  }, [])

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(rendered).then(() => {
      setCopyConfirm(true)
      setTimeout(() => setCopyConfirm(false), 2000)
    })
  }, [rendered])

  const handlePrint = useCallback(() => {
    const printWin = window.open("", "_blank")
    if (!printWin) return
    printWin.document.write(`<!DOCTYPE html>
<html>
<head>
<title>${doc?.title ?? "Document"}</title>
<style>
  body { font-family: "Courier New", monospace; font-size: 12pt; line-height: 1.6; margin: 1in; }
  pre { white-space: pre-wrap; word-break: break-word; font-family: inherit; }
  h1 { font-size: 14pt; }
  .draft-warning { border: 2px solid #c00; padding: 8px; margin-bottom: 16px; font-weight: bold; }
</style>
</head>
<body>
<div class="draft-warning">DRAFT — Requires qualified Texas attorney review before filing or sending. Not legal advice.</div>
<pre>${rendered}</pre>
</body>
</html>`)
    printWin.document.close()
    printWin.print()
  }, [doc, rendered])

  if (!doc) {
    return (
      <div style={{ padding: 24 }}>
        <Body1>Document not found. <Link to="/documents">Return to Document Center</Link></Body1>
      </div>
    )
  }

  const isTemplate = doc.type === "template"
  const isOfficialLink = doc.type === "official-link"
  const isReference = doc.type === "reference"

  return (
    <div style={{ padding: "24px", maxWidth: 1000, margin: "0 auto" }}>
      {/* Breadcrumb */}
      <div style={{ marginBottom: 8, fontSize: 13, color: tokens.colorNeutralForeground3 }}>
        <Link to="/" style={{ color: tokens.colorNeutralForeground3, textDecoration: "none" }}>Dashboard</Link>
        {" › "}
        <Link to="/documents" style={{ color: tokens.colorNeutralForeground3, textDecoration: "none" }}>Document Center</Link>
        {" › "}
        <span>{doc.title}</span>
      </div>

      {/* Back button */}
      <div style={{ marginBottom: 16 }}>
        <Link to="/documents" style={{ textDecoration: "none" }}>
          <Button appearance="subtle" icon={<ArrowLeft24Regular />} size="small">
            Back to Document Center
          </Button>
        </Link>
      </div>

      {/* Header */}
      <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
        {isTemplate && <Badge color="brand" appearance="filled"><DocumentText24Regular style={{ fontSize: 14 }} /> Template</Badge>}
        {isOfficialLink && <Badge color="informative" appearance="filled"><Link24Regular style={{ fontSize: 14 }} /> Official Link</Badge>}
        {isReference && <Badge color="subtle" appearance="filled">Reference</Badge>}
        <Badge color="subtle" appearance="outline">{doc.category}</Badge>
        <Badge color="warning" appearance="tint">DRAFT</Badge>
      </div>

      <Title1 style={{ display: "block", marginBottom: 4 }}>{doc.title}</Title1>
      {doc.subtitle && (
        <div style={{ fontSize: 15, color: tokens.colorNeutralForeground2, marginBottom: 8 }}>{doc.subtitle}</div>
      )}
      {doc.statute && (
        <div style={{ fontFamily: "monospace", fontSize: 13, color: tokens.colorNeutralForeground3, marginBottom: 12 }}>
          {doc.statute}
        </div>
      )}

      <Body1 style={{ color: tokens.colorNeutralForeground2, display: "block", marginBottom: 20, maxWidth: 760 }}>
        {doc.description}
      </Body1>

      <MessageBar intent="warning" style={{ marginBottom: 24, maxWidth: 760 }}>
        <MessageBarBody>
          <strong>DRAFT.</strong> This content requires review by a qualified Texas attorney before filing, sending, or professional reliance.
          TMHL Navigator is a legal reference tool — not legal advice and not a practice management system.
        </MessageBarBody>
      </MessageBar>

      {/* Official link */}
      {isOfficialLink && doc.officialUrl && (
        <div style={{
          padding: "16px 20px",
          background: tokens.colorNeutralBackground2,
          border: `1px solid ${tokens.colorNeutralStroke2}`,
          borderRadius: 8,
          marginBottom: 24,
        }}>
          <Subtitle1 style={{ display: "block", marginBottom: 8 }}>Official Source</Subtitle1>
          <a
            href={doc.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: tokens.colorBrandForeground1, fontSize: 15, wordBreak: "break-all" }}
          >
            {doc.officialUrl}
          </a>
          <Body1 style={{ display: "block", marginTop: 8, fontSize: 13, color: tokens.colorNeutralForeground3 }}>
            Opens the official Texas government source in a new tab. Verify that the page is current before reliance.
          </Body1>
        </div>
      )}

      {/* Template: fields + preview */}
      {isTemplate && (
        <div style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: 24, alignItems: "flex-start" }}>
          {/* Fields panel */}
          <div>
            <Subtitle1 style={{ display: "block", marginBottom: 16 }}>Fill In Fields</Subtitle1>
            <Body1 style={{ fontSize: 13, color: tokens.colorNeutralForeground3, display: "block", marginBottom: 16 }}>
              Fill in the fields below to populate the template. Leave blank to show placeholders.
              <br /><strong>No data is saved or transmitted.</strong>
            </Body1>
            {doc.fields?.map((field) => (
              <FieldInput
                key={field.id}
                field={field}
                value={fieldValues[field.id] ?? ""}
                onChange={(v) => handleFieldChange(field.id, v)}
              />
            ))}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
              <Button
                appearance="primary"
                icon={<Print24Regular />}
                onClick={handlePrint}
              >
                Print
              </Button>
              <Button
                appearance="secondary"
                icon={<Copy24Regular />}
                onClick={handleCopy}
              >
                {copyConfirm ? "Copied!" : "Copy Text"}
              </Button>
              <Button
                appearance="subtle"
                onClick={() => setFieldValues({})}
              >
                Clear
              </Button>
            </div>
          </div>

          {/* Preview panel */}
          <div>
            <Subtitle1 style={{ display: "block", marginBottom: 12 }}>Document Preview</Subtitle1>
            <div
              style={{
                fontFamily: '"Courier New", monospace',
                fontSize: 12,
                lineHeight: 1.7,
                whiteSpace: "pre-wrap",
                background: tokens.colorNeutralBackground2,
                border: `1px solid ${tokens.colorNeutralStroke2}`,
                borderRadius: 8,
                padding: "16px 18px",
                minHeight: 400,
                overflowX: "auto",
                color: tokens.colorNeutralForeground1,
              }}
            >
              {rendered}
            </div>
            <div style={{ fontSize: 11, color: tokens.colorNeutralForeground3, marginTop: 8, fontStyle: "italic" }}>
              Preview only — requires attorney review before professional use.
            </div>
          </div>
        </div>
      )}

      {/* Reference: show full body */}
      {isReference && doc.templateBody && (
        <div>
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            <Button
              appearance="secondary"
              icon={<Print24Regular />}
              onClick={handlePrint}
              size="small"
            >
              Print
            </Button>
            <Button
              appearance="secondary"
              icon={<Copy24Regular />}
              onClick={handleCopy}
              size="small"
            >
              {copyConfirm ? "Copied!" : "Copy Text"}
            </Button>
          </div>
          <div
            style={{
              fontFamily: '"Courier New", monospace',
              fontSize: 12.5,
              lineHeight: 1.8,
              whiteSpace: "pre-wrap",
              background: tokens.colorNeutralBackground2,
              border: `1px solid ${tokens.colorNeutralStroke2}`,
              borderRadius: 8,
              padding: "18px 20px",
              color: tokens.colorNeutralForeground1,
            }}
          >
            {doc.templateBody}
          </div>
        </div>
      )}

      {/* Tags */}
      {doc.tags && doc.tags.length > 0 && (
        <div style={{ marginTop: 32 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: tokens.colorNeutralForeground3, marginBottom: 6 }}>Tags</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {doc.tags.map((tag) => (
              <Badge key={tag} color="subtle" appearance="outline" size="small">{tag}</Badge>
            ))}
          </div>
        </div>
      )}

      {/* Related links */}
      <Accordion multiple style={{ marginTop: 32 }}>
        <AccordionItem value="usage">
          <AccordionHeader>
            <span style={{ fontWeight: 600 }}>Usage Guidance & Limitations</span>
          </AccordionHeader>
          <AccordionPanel>
            <ul style={{ paddingLeft: 20, lineHeight: 1.9, fontSize: 14 }}>
              <li>This content is a DRAFT for reference and attorney review — not a finished legal document.</li>
              <li>All content requires review by a qualified Texas attorney familiar with current law and local practice before filing or sending.</li>
              <li>Statutes and rules change. Verify current law before reliance.</li>
              <li>Local court practices vary significantly. Consult the clerk's office and local counsel.</li>
              <li>No data entered here is saved, transmitted, or stored. Close the page to discard.</li>
              <li>This is not legal advice and does not create an attorney-client relationship.</li>
            </ul>
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="related">
          <AccordionHeader>
            <span style={{ fontWeight: 600 }}>Related Practice Modules</span>
          </AccordionHeader>
          <AccordionPanel>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {[
                { label: "Civil Commitment", path: "/civil" },
                { label: "Criminal MH", path: "/criminal" },
                { label: "Attorney Access", path: "/attorney" },
                { label: "Patient Rights", path: "/rights" },
                { label: "Statutes", path: "/statutes" },
              ].map((rel) => (
                <Link
                  key={rel.path}
                  to={rel.path}
                  style={{
                    padding: "6px 12px",
                    background: tokens.colorNeutralBackground2,
                    border: `1px solid ${tokens.colorNeutralStroke2}`,
                    borderRadius: 20,
                    textDecoration: "none",
                    fontSize: 13,
                    color: tokens.colorBrandForeground1,
                  }}
                >
                  {rel.label}
                </Link>
              ))}
            </div>
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
