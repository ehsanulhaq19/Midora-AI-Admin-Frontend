/**
 * English translations - Main index
 * Combines all English translation modules
 */

import { common } from "./common";
import { welcome } from "./welcome";
import { dashboard } from "./dashboard";
import { users } from "./users";
import { payments } from "./payments";
import { admin } from "./admin";
import { modelConfiguration } from "./modelConfiguration";
import { reports } from "./reports";
import { midora } from "./midora-products";


import { signup } from "./login";

export const enTranslations = {
  common,
  welcome,
  dashboard,
  signup,
  users,
  admin,
  reports,
  payments,
  modelConfiguration,
  midora
};
