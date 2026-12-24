# Commentary Forms rendering patterns

## Markdown or MDX

```md
<Form src="../forms/release-readiness.form.yaml" />
```

Use `<Form id="release-readiness" />` only when the id is resolvable in the review context.

## Static HTML

```html
<form data-commentary-form="security-review" data-commentary-form-src="../forms/security-review.form.yaml">
  <label for="projectName">Project</label>
  <input id="projectName" data-commentary-field="projectName">
</form>
```

Use `data-commentary-field` for controls. Keep radio group names consistent. Conditional visibility may use supported safe-logic metadata; it must not conceal required fields.

## Live Preview custom renderer

For bundled code, install `@commentary-dev/sdk@0.1.0` and import `@commentary-dev/sdk/forms` inside the renderer. For plain HTML, set the exact parent origin and load this script before initializing the form:

```html
<script>
  window.__COMMENTARY_PARENT_ORIGIN__ = "https://commentary.dev";
</script>
<script
  src="https://cdn.jsdelivr.net/npm/@commentary-dev/sdk@0.1.0/dist/forms/index.js"
  integrity="sha384-OCMsfit9bDbHvvKe3s3Zv0s40MnB1c5yTRko5zqVxt4agDL4C6AM+m1OciTHIg+/"
  crossorigin="anonymous"
></script>
```

Each URL is pinned to the npm release. When upgrading, update the version and checksum together. If the page enforces a script policy, allow the exact asset URL or serve the same bytes from your own origin.

Submit structured values through `window.CommentaryForms.submitForm`. Renderer metadata identifies the renderer but must not contain secrets or user content unrelated to the form.

Use `renderAdaptiveState` and `clearAdaptiveState` for adaptive waiting and phase transitions. The renderer presents generated sections for the current submission instance; it does not rewrite the shared source contract.
