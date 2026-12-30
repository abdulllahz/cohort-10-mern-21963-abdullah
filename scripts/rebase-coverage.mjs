// Coverage paths are relative to each package, but SonarQube resolves them from the repo root
import { readFileSync, writeFileSync } from 'node:fs';

for (const pkg of ['server', 'client']) {
  const report = `${pkg}/coverage/lcov.info`;
  const rebased = readFileSync(report, 'utf8').replace(
    /^SF:(.*)$/gm,
    (line, file) => `SF:${pkg}/${file.replaceAll('\\', '/')}`,
  );
  writeFileSync(report, rebased);
}
