// SPDX-FileCopyrightText: 2026 Sebastien Rousseau <sebastienrousseau@users.noreply.github.com>
// SPDX-License-Identifier: Apache-2.0 OR MIT

export interface TsconfigConfig {
  [key: string]: unknown;
}

declare const config: TsconfigConfig;
export default config;
