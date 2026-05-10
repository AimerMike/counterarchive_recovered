/** Bilingual semantic axis layer for the Fiction Layer generator (no archive tag imports). */

export type SemanticAxisId =
  | 'gender'
  | 'race'
  | 'region'
  | 'disability'
  | 'age'
  | 'religion'
  | 'workplace_hierarchy'
  | 'family_role'
  | 'host_parasite'
  | 'biological_chain_metaphor'
  | 'camera_evidence'
  | 'law_enforcement'
  | 'platform_user'

export type SemanticEntity = {
  id: string
  zh: string
  en: string
  descriptionZh?: string
  descriptionEn?: string
}

export type SemanticAxis = {
  id: SemanticAxisId
  zh: string
  en: string
  descriptionZh: string
  descriptionEn: string
  entities: SemanticEntity[]
  tests: string[]
  riskNotesZh?: string
  riskNotesEn?: string
  creativeUseZh?: string
  creativeUseEn?: string
}

export type ReversalTest = {
  id: string
  zh: string
  en: string
  questionZh: string
  questionEn: string
}

export type OutputMediaOption = { id: string; zh: string; en: string }

function ent(id: string, zh: string, en: string, dz?: string, de?: string): SemanticEntity {
  return { id, zh, en, descriptionZh: dz, descriptionEn: de }
}

export const reversalTests: ReversalTest[] = [
  {
    id: 'swap_entities',
    zh: '互换双方',
    en: 'Swap entities',
    questionZh: '若交换 A/B，谁被视为合理、谁被视为越界？',
    questionEn: 'If A/B swap, who reads as reasonable vs out of line?',
  },
  {
    id: 'reverse_body_access',
    zh: '反转身体接触权',
    en: 'Reverse body access',
    questionZh: '谁的身体可被检查展示，谁的边界被默认保护？',
    questionEn: 'Whose body is inspectable vs whose boundaries are default-protected?',
  },
  {
    id: 'reverse_evidence_control',
    zh: '反转证据控制',
    en: 'Reverse evidence control',
    questionZh: '谁能保存传播删除证据链？',
    questionEn: 'Who can keep, share, or delete the evidence chain?',
  },
  {
    id: 'reverse_who_is_believed',
    zh: '反转谁被相信',
    en: 'Reverse who is believed',
    questionZh: '同一叙述在谁口中可信？',
    questionEn: 'Whose telling is credited?',
  },
  {
    id: 'reverse_shame',
    zh: '反转羞耻归属',
    en: 'Reverse shame',
    questionZh: '羞耻被安装在哪一方以维稳？',
    questionEn: 'Where is shame installed to stabilize power?',
  },
  {
    id: 'reverse_legality',
    zh: '反转合法性话术',
    en: 'Reverse legality rhetoric',
    questionZh: '合法合规话术在为谁挡箭？',
    questionEn: 'Who is shielded by legal/procedural talk?',
  },
  {
    id: 'reverse_archive_ownership',
    zh: '反转档案所有权',
    en: 'Reverse archive ownership',
    questionZh: '谁拥有叙事与记忆归档权？',
    questionEn: 'Who owns narrative and memory archives?',
  },
  {
    id: 'reverse_social_sympathy',
    zh: '反转社会同情',
    en: 'Reverse social sympathy',
    questionZh: '同情默认流向谁、从谁身上撤回？',
    questionEn: 'Where does sympathy flow vs from whom is it withdrawn?',
  },
  {
    id: 'reverse_searchability',
    zh: '反转可搜索性',
    en: 'Reverse searchability',
    questionZh: '哪些词可检索、哪些事件被静音？',
    questionEn: 'Which keywords are searchable vs which events are quieted?',
  },
  {
    id: 'reverse_memory_erasure',
    zh: '反转记忆抹除',
    en: 'Reverse memory erasure',
    questionZh: '谁被鼓励遗忘、谁被要求反复自证？',
    questionEn: 'Who is nudged to forget vs who must self-prove?',
  },
  {
    id: 'reverse_credit',
    zh: '反转成果归属',
    en: 'Reverse credit',
    questionZh: '价值产出归谁命名？',
    questionEn: 'Who names produced value?',
  },
  {
    id: 'reverse_care_labor',
    zh: '反转照护劳动',
    en: 'Reverse care labor',
    questionZh: '照护与情绪劳动被自然化给谁？',
    questionEn: 'Whose care labor is naturalized?',
  },
  {
    id: 'reverse_proxy_formation',
    zh: '反转代理化',
    en: 'Reverse proxy formation',
    questionZh: '谁被训练成结构代理？',
    questionEn: 'Who is trained as the structures proxy?',
  },
]

export const outputMediaOptions: OutputMediaOption[] = [
  { id: 'novel_outline', zh: '小说大纲', en: 'Novel outline' },
  { id: 'crime_fiction', zh: '犯罪小说', en: 'Crime fiction' },
  { id: 'video_essay', zh: '视频脚本', en: 'Video essay script' },
  { id: 'comic_storyboard', zh: '漫画分镜', en: 'Comic storyboard' },
  { id: 'game_questline', zh: '游戏任务线', en: 'Game questline' },
  { id: 'interactive_fiction', zh: '互动小说', en: 'Interactive fiction' },
  { id: 'podcast_episode', zh: '播客大纲', en: 'Podcast outline' },
  { id: 'visual_art_concept', zh: '视觉艺术概念', en: 'Visual art concept' },
  { id: 'blog_essay', zh: '博客文章', en: 'Blog essay' },
  { id: 'legal_thriller', zh: '法律惊悚', en: 'Legal thriller' },
  { id: 'institutional_horror', zh: '制度恐怖', en: 'Institutional horror' },
  { id: 'black_comedy', zh: '黑色喜剧', en: 'Black comedy' },
]

export const semanticAxes: SemanticAxis[] = [
  {
    id: 'gender',
    zh: '性别轴',
    en: 'Gender axis',
    descriptionZh: '性别化权力与凝视如何分配叙事（虚构层）。',
    descriptionEn: 'How gendered power and gaze allocate narrative (fiction layer).',
    entities: [
      ent('male', '男性', 'Male'),
      ent('female', '女性', 'Female'),
      ent('biological_female', '生理女', 'Biological female'),
      ent('patriarchal_proxy', '男权代理者', 'Patriarchal proxy'),
      ent('male_institution', '男性机构', 'Male-coded institution'),
      ent('male_gaze', '男性凝视', 'Male gaze'),
    ],
    tests: ['swap_entities', 'reverse_who_is_believed', 'reverse_shame', 'reverse_social_sympathy'],
    creativeUseZh: '虚构角色与镜头伦理，不做现实指控。',
    creativeUseEn: 'Fictional roles and camera ethics only.',
  },
  {
    id: 'race',
    zh: '种族轴',
    en: 'Race axis',
    descriptionZh: '种族化结构与可见性风险（虚构层）。',
    descriptionEn: 'Racialized structure, visibility, risk (fiction layer).',
    entities: [
      ent('white', '白人', 'White'),
      ent('black', '黑人', 'Black'),
      ent('asian', '亚洲人', 'Asian'),
      ent('indigenous', '原住民', 'Indigenous'),
      ent('racial_majority', '种族多数者', 'Racial majority'),
      ent('racial_minority', '种族少数者', 'Racial minority'),
    ],
    tests: ['swap_entities', 'reverse_who_is_believed', 'reverse_searchability', 'reverse_memory_erasure'],
    riskNotesZh: '不煽动对真实族群的仇恨。',
    riskNotesEn: 'No incitement against real groups.',
  },
  {
    id: 'region',
    zh: '地域轴',
    en: 'Region axis',
    descriptionZh: '本地外来旅行边境等位置与叙事权。',
    descriptionEn: 'Local/outsider/travel/border positions and narrative power.',
    entities: [
      ent('local', '本地人', 'Local'),
      ent('outsider', '外来人', 'Outsider'),
      ent('traveler', '旅行者', 'Traveler'),
      ent('migrant', '移民', 'Migrant'),
      ent('border_subject', '边境人', 'Border subject'),
      ent('urban', '都市人', 'Urban'),
      ent('rural', '乡村人', 'Rural'),
    ],
    tests: ['reverse_who_is_believed', 'reverse_searchability', 'reverse_memory_erasure', 'reverse_social_sympathy'],
  },
  {
    id: 'disability',
    zh: '身体能力轴',
    en: 'Disability axis',
    descriptionZh: '健全中心主义与医疗权威与可信度。',
    descriptionEn: 'Ableism, medical authority, credibility.',
    entities: [
      ent('able_bodied', '健全人', 'Able-bodied'),
      ent('disabled', '残疾人', 'Disabled'),
      ent('patient', '病人', 'Patient'),
      ent('care_dependent', '照护依赖者', 'Care-dependent'),
      ent('medical_authority', '医疗权威', 'Medical authority'),
    ],
    tests: ['reverse_body_access', 'reverse_who_is_believed', 'reverse_care_labor', 'reverse_legality'],
  },
  {
    id: 'age',
    zh: '年龄轴',
    en: 'Age axis',
    descriptionZh: '年龄与权威叠加在可信度上。',
    descriptionEn: 'Age and authority stacking on credibility.',
    entities: [
      ent('minor', '未成年人', 'Minor'),
      ent('young_woman', '年轻女性', 'Young woman'),
      ent('adult', '成年人', 'Adult'),
      ent('elder', '老年人', 'Elder'),
      ent('authority_adult', '权威成年人', 'Authority adult'),
    ],
    tests: ['reverse_who_is_believed', 'reverse_proxy_formation', 'reverse_shame'],
  },
  {
    id: 'religion',
    zh: '宗教轴',
    en: 'Religion axis',
    descriptionZh: '宗教语言或权威作为控制结构（非对信徒群体仇恨）。',
    descriptionEn: 'Religious language/authority as control (not hatred toward believers).',
    entities: [
      ent('religious_authority', '宗教权威', 'Religious authority'),
      ent('believer', '信徒', 'Believer'),
      ent('non_believer', '非信徒', 'Non-believer'),
      ent('religious_majority', '宗教多数者', 'Religious majority'),
      ent('religious_minority', '宗教少数者', 'Religious minority'),
      ent('woman_under_religious_rule', '被宗教规训的女性', 'Woman under religious rule'),
    ],
    tests: ['reverse_legality', 'reverse_shame', 'reverse_who_is_believed', 'reverse_proxy_formation'],
    riskNotesZh: '聚焦制度话语，不扩展为对宗教全体的敌意。',
    riskNotesEn: 'Focus institutional discourse, not hostility to all adherents.',
  },
  {
    id: 'workplace_hierarchy',
    zh: '职场上下级轴',
    en: 'Workplace hierarchy axis',
    descriptionZh: '科层与成果占有。',
    descriptionEn: 'Hierarchy and credit capture.',
    entities: [
      ent('boss', '老板', 'Boss'),
      ent('manager', '管理者', 'Manager'),
      ent('employee', '员工', 'Employee'),
      ent('female_founder', '女性创始人', 'Female founder'),
      ent('male_founder', '男性创始人', 'Male founder'),
      ent('free_laborer', '免费劳动力', 'Free laborer'),
      ent('credit_taker', '成果占有者', 'Credit taker'),
    ],
    tests: ['reverse_credit', 'reverse_proxy_formation', 'reverse_who_is_believed', 'reverse_archive_ownership'],
  },
  {
    id: 'family_role',
    zh: '家庭角色轴',
    en: 'Family role axis',
    descriptionZh: '照护羞耻牺牲脚本。',
    descriptionEn: 'Care, shame, sacrifice scripts.',
    entities: [
      ent('father', '父亲', 'Father'),
      ent('mother', '母亲', 'Mother'),
      ent('daughter', '女儿', 'Daughter'),
      ent('son', '儿子', 'Son'),
      ent('wife', '妻子', 'Wife'),
      ent('husband', '丈夫', 'Husband'),
      ent('boy_mom', '男宝妈', 'Boy-mom trope'),
      ent('caregiver', '照护者', 'Caregiver'),
    ],
    tests: ['reverse_care_labor', 'reverse_shame', 'reverse_social_sympathy', 'reverse_proxy_formation'],
  },
  {
    id: 'host_parasite',
    zh: '宿主-寄生结构轴',
    en: 'Host-parasite axis',
    descriptionZh: '制度隐喻：提取改名代理化（非生物学指控个人）。',
    descriptionEn: 'Institutional metaphor: extraction, renaming, proxies.',
    entities: [
      ent('host', '宿主', 'Host'),
      ent('parasite_structure', '寄生结构', 'Parasite structure'),
      ent('extractor', '吸取者', 'Extractor'),
      ent('renamer', '改名者', 'Renamer'),
      ent('value_producer', '价值生产者', 'Value producer'),
      ent('proxy_host', '代理化宿主', 'Proxy host'),
    ],
    tests: ['reverse_credit', 'reverse_proxy_formation', 'reverse_archive_ownership', 'reverse_memory_erasure'],
    riskNotesZh: '不用于去人化受保护群体。',
    riskNotesEn: 'Not for dehumanizing protected groups.',
  },
  {
    id: 'biological_chain_metaphor',
    zh: '生物链隐喻轴',
    en: 'Biological chain metaphor',
    descriptionZh: '象征恐怖游戏视觉（非动物化真实群体）。',
    descriptionEn: 'Symbolic horror/game visuals only.',
    entities: [
      ent('predator', '捕食者', 'Predator'),
      ent('prey', '猎物', 'Prey'),
      ent('scavenger', '食腐者', 'Scavenger'),
      ent('camouflage_actor', '拟态者', 'Camouflage actor'),
      ent('swarm', '群体性围猎者', 'Swarm hunter'),
      ent('ecosystem', '生态系统', 'Ecosystem'),
    ],
    tests: ['reverse_searchability', 'reverse_memory_erasure', 'reverse_shame'],
    riskNotesZh: '象征虚构 only.',
    riskNotesEn: 'Symbolic fiction only.',
  },
  {
    id: 'camera_evidence',
    zh: '镜头与证据链轴',
    en: 'Camera evidence axis',
    descriptionZh: '镜头权力与证据链控制。',
    descriptionEn: 'Camera power and evidence control.',
    entities: [
      ent('camera_holder', '镜头持有者', 'Camera holder'),
      ent('recorded_subject', '被拍摄者', 'Recorded subject'),
      ent('archive_owner', '档案所有者', 'Archive owner'),
      ent('viewer', '观看者', 'Viewer'),
      ent('evidence_controller', '证据控制者', 'Evidence controller'),
      ent('deleted_subject', '被删除者', 'Deleted subject'),
    ],
    tests: ['reverse_evidence_control', 'reverse_searchability', 'reverse_archive_ownership', 'reverse_who_is_believed'],
  },
  {
    id: 'law_enforcement',
    zh: '执法权力轴',
    en: 'Law enforcement axis',
    descriptionZh: '程序与身体检查叙事（虚构层）。',
    descriptionEn: 'Procedure and body narratives (fiction layer).',
    entities: [
      ent('law_enforcer', '执法者', 'Law enforcer'),
      ent('inspected_body', '被检查身体', 'Inspected body'),
      ent('detained_person', '被拘押者', 'Detained person'),
      ent('procedure_owner', '程序所有者', 'Procedure owner'),
      ent('evidence_holder', '证据持有者', 'Evidence holder'),
    ],
    tests: ['reverse_body_access', 'reverse_evidence_control', 'reverse_legality', 'reverse_who_is_believed'],
    riskNotesZh: '无现实违法操作步骤。',
    riskNotesEn: 'No operational crime instructions.',
  },
  {
    id: 'platform_user',
    zh: '平台与用户轴',
    en: 'Platform-user axis',
    descriptionZh: '审核算法与被删除发声者。',
    descriptionEn: 'Moderation, algorithms, deleted speakers.',
    entities: [
      ent('platform', '平台', 'Platform'),
      ent('user', '用户', 'User'),
      ent('moderator', '审核者', 'Moderator'),
      ent('deleted_speaker', '被删除发声者', 'Deleted speaker'),
      ent('rage_trigger_event', '怒气触发事件', 'Rage-trigger event'),
      ent('visibility_algorithm', '可见性算法', 'Visibility algorithm'),
    ],
    tests: ['reverse_searchability', 'reverse_evidence_control', 'reverse_memory_erasure', 'reverse_social_sympathy'],
  },
]

export const RELATION_AXIS_KEYS: SemanticAxisId[] = semanticAxes.map((a) => a.id)

export function getAxisById(id: string): SemanticAxis | undefined {
  return semanticAxes.find((a) => a.id === id)
}

export function getEntityById(axisId: string, entityId: string): SemanticEntity | undefined {
  return getAxisById(axisId)?.entities.find((e) => e.id === entityId)
}

export function getDefaultEntitiesForAxis(axisId: string): { entityA: SemanticEntity; entityB: SemanticEntity } | null {
  const axis = getAxisById(axisId)
  if (!axis || axis.entities.length < 2) return null
  return { entityA: axis.entities[0], entityB: axis.entities[1] }
}

export function getReversalTestById(id: string): ReversalTest | undefined {
  return reversalTests.find((t) => t.id === id)
}

export function getOutputMediaById(id: string): OutputMediaOption | undefined {
  return outputMediaOptions.find((m) => m.id === id)
}

export type AxisAdvancedFields = {
  /** Semantic entity id for slot A */
  entityA: string
  /** Semantic entity id for slot B */
  entityB: string
  swapAB: boolean
  reverseSocialJudgment: boolean
  reverseBodyAccess: boolean
  reverseEvidenceControl: boolean
  reverseWhoIsBelieved: boolean
  reverseArchiveOwnership: boolean
  /** Reversal test ids chosen for this axis row */
  selectedTags: string[]
}

export function defaultAxisFields(): AxisAdvancedFields {
  return {
    entityA: '',
    entityB: '',
    swapAB: false,
    reverseSocialJudgment: false,
    reverseBodyAccess: false,
    reverseEvidenceControl: false,
    reverseWhoIsBelieved: false,
    reverseArchiveOwnership: false,
    selectedTags: [],
  }
}

export function mergeAllAdvancedTags(states: Record<SemanticAxisId, AxisAdvancedFields>): string[] {
  const set = new Set<string>()
  for (const axis of RELATION_AXIS_KEYS) {
    const f = states[axis]
    const hasAny =
      f.swapAB ||
      f.reverseSocialJudgment ||
      f.reverseBodyAccess ||
      f.reverseEvidenceControl ||
      f.reverseWhoIsBelieved ||
      f.reverseArchiveOwnership ||
      f.entityA.length > 0 ||
      f.entityB.length > 0 ||
      f.selectedTags.length > 0
    if (!hasAny) continue
    set.add(`axis:${axis}`)
    if (f.entityA) set.add(`entity_a:${axis}:${f.entityA}`)
    if (f.entityB) set.add(`entity_b:${axis}:${f.entityB}`)
    if (f.swapAB) set.add('swap_ab')
    if (f.reverseSocialJudgment) set.add('reverse_social_sympathy')
    if (f.reverseBodyAccess) set.add('reverse_body_access')
    if (f.reverseEvidenceControl) set.add('reverse_evidence_control')
    if (f.reverseWhoIsBelieved) set.add('reverse_who_is_believed')
    if (f.reverseArchiveOwnership) set.add('reverse_archive_ownership')
    f.selectedTags.forEach((t) => set.add(`rt:${t}`))
  }
  return [...set]
}

export function axisSummaryLine(axis: SemanticAxisId, swapAB: boolean): string {
  return `${axis}${swapAB ? ' · swapAB' : ''}`
}

/** @deprecated Internal routing only — prefer semanticAxes entities. */
export const AXIS_TAG_BUCKETS: Record<SemanticAxisId, readonly string[]> = Object.fromEntries(
  semanticAxes.map((a) => [a.id, a.tests as readonly string[]])
) as Record<SemanticAxisId, readonly string[]>
