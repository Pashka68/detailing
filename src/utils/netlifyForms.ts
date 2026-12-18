/**
 * Отправка формы в Netlify Forms через AJAX.
 * Формы зарегистрированы в статическом файле public/__forms.html —
 * имена полей должны совпадать с ним один в один.
 */
export async function submitNetlifyForm(
  formName: string,
  fields: Record<string, string>
): Promise<void> {
  const body = new URLSearchParams({ 'form-name': formName, ...fields });
  const response = await fetch('/__forms.html', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });
  if (!response.ok) {
    throw new Error(`Form submission failed with status ${response.status}`);
  }
}
