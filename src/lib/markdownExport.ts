import { sections } from './formDefinitions';

type FieldValue = string | string[] | { selected: string; text: string };

function formatValue(value: FieldValue | undefined, placeholder?: string): string {
  if (!value) return placeholder || '___________';
  if (typeof value === 'string') return value.trim() || placeholder || '___________';
  if (Array.isArray(value)) return value.length > 0 ? value.join(', ') : placeholder || '___________';
  if (typeof value === 'object' && 'selected' in value) {
    const parts = [];
    if (value.selected) parts.push(value.selected);
    if (value.text) parts.push(`(${value.text})`);
    return parts.length > 0 ? parts.join(' ') : placeholder || '___________';
  }
  return placeholder || '___________';
}

export function generateMarkdown(allData: Record<string, Record<string, FieldValue>>): string {
  const lines: string[] = [];

  lines.push('# Knowledge Request: Information Needed from Current Developer');
  lines.push('');
  lines.push('**To:** Current Developer / Technical Lead');
  lines.push('**From:** New Development Team');
  lines.push(`**Date:** ${new Date().toISOString().split('T')[0]}`);
  lines.push('');
  lines.push('---');
  lines.push('');

  for (const section of sections) {
    const sectionData = allData[section.key] || {};

    lines.push(`## ${section.title}`);
    lines.push('');

    for (const subsection of section.subsections) {
      lines.push(`### ${subsection.title}`);
      lines.push('');

      for (const field of subsection.fields) {
        const value = sectionData[field.key];
        const formatted = formatValue(value);

        if (field.helpText) {
          lines.push(`> ${field.helpText}`);
          lines.push('');
        }

        lines.push(`**${field.label}**`);
        lines.push('');

        if (field.type === 'radio' && field.options) {
          for (const opt of field.options) {
            const checked = (typeof value === 'string' && value === opt) ? 'x' : ' ';
            lines.push(`- [${checked}] ${opt}`);
          }
          lines.push('');
        } else if (field.type === 'checkbox' && field.options) {
          const selected = Array.isArray(value) ? value : [];
          for (const opt of field.options) {
            const checked = selected.includes(opt) ? 'x' : ' ';
            lines.push(`- [${checked}] ${opt}`);
          }
          lines.push('');
        } else if (field.type === 'radio_with_text' && field.options) {
          const obj = (typeof value === 'object' && value !== null && !Array.isArray(value))
            ? value as { selected: string; text: string }
            : { selected: '', text: '' };
          for (const opt of field.options) {
            const checked = obj.selected === opt ? 'x' : ' ';
            lines.push(`- [${checked}] ${opt}`);
          }
          if (obj.text) {
            lines.push(`  Additional detail: ${obj.text}`);
          }
          lines.push('');
        } else if (field.type === 'textarea') {
          lines.push('```');
          lines.push(formatted);
          lines.push('```');
          lines.push('');
        } else {
          lines.push(formatted);
          lines.push('');
        }
      }
    }

    lines.push('---');
    lines.push('');
  }

  lines.push('');
  lines.push('*Exported from Knowledge Transfer App*');
  lines.push(`*Export date: ${new Date().toISOString()}*`);

  return lines.join('\n');
}
