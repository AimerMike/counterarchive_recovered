import type { BilingualText } from "./archive-taxonomy"

export type UserRoleId =
  | "public_viewer"
  | "wallet_user"
  | "verified_creator"
  | "paid_creator"
  | "maintainer"

export type Role = UserRoleId

export type RoleSpec = {
  id: UserRoleId
  label: BilingualText
  description: BilingualText
}

export const roleSpecs: RoleSpec[] = [
  {
    id: "public_viewer",
    label: { en: "Public Viewer", zh: "公开浏览者" },
    description: {
      en: "Can browse safe public event descriptions for free.",
      zh: "可免费浏览安全公开的事件短描述。",
    },
  },
  {
    id: "wallet_user",
    label: { en: "Wallet User", zh: "钱包用户" },
    description: {
      en: "Signs in with crypto wallet to contribute, save, and register proof.",
      zh: "通过加密钱包登录，用于贡献、保存和登记证明。",
    },
  },
  {
    id: "verified_creator",
    label: { en: "Verified Woman Creator", zh: "已验证女性创作者" },
    description: {
      en: "Consent-based verification through voice note, call, or community vouch.",
      zh: "通过语音、通话或社群背书进行基于同意的验证。",
    },
  },
  {
    id: "paid_creator",
    label: { en: "Paid Creator", zh: "付费创作者" },
    description: {
      en: "Can unlock advanced semantic transformation with crypto.",
      zh: "可用加密货币解锁高级语义转换。",
    },
  },
  {
    id: "maintainer",
    label: { en: "Maintainer", zh: "维护者" },
    description: {
      en: "Reviews submissions, taxonomy, verification requests, and proof metadata.",
      zh: "复核提交、分类、验证请求和证明元数据。",
    },
  },
]
