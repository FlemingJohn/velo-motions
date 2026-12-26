import { z } from "zod";

export const brandSchema = z.object({
  productName: z.string(),
  tagline: z.string(),
  primaryColor: z.string(),
  accentColor: z.string(),
  backgroundColor: z.string(),
  cardColor: z.string(),
  textColor: z.string(),
  secondaryTextColor: z.string(),
  logoUrl: z.string().optional(),
});

export const heroShowcaseDataSchema = z.object({
  firstHeadline: z.string(),
  secondHeadline: z.string(),
  screenshotUrl: z.string().optional(),
});

export const uiHover3DDataSchema = z.object({
  windowLabel: z.string().optional(),
});

export const aiChatReplyDataSchema = z.object({
  userPrompt: z.string(),
  replyTitle: z.string(),
  bullets: z.array(z.string()).min(1),
  closingLine: z.string(),
  followUpMessage: z.string(),
});

export const callToActionDataSchema = z.object({
  buttonLabel: z.string(),
  bottomText: z.string().optional(),
});

export const heroShowcasePropsSchema = heroShowcaseDataSchema.extend({
  brand: brandSchema,
});

export const uiHover3DPropsSchema = uiHover3DDataSchema.extend({
  brand: brandSchema,
});

export const aiChatReplyPropsSchema = aiChatReplyDataSchema.extend({
  brand: brandSchema,
});

export const callToActionPropsSchema = callToActionDataSchema.extend({
  brand: brandSchema,
});

export const sceneSchema = z.discriminatedUnion("templateName", [
  z.object({
    id: z.string(),
    templateName: z.literal("hero-showcase"),
    durationInFrames: z.number().int().positive(),
    data: heroShowcaseDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("3d-ui-hover"),
    durationInFrames: z.number().int().positive(),
    data: uiHover3DDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("ai-chat-reply"),
    durationInFrames: z.number().int().positive(),
    data: aiChatReplyDataSchema,
  }),
  z.object({
    id: z.string(),
    templateName: z.literal("call-to-action"),
    durationInFrames: z.number().int().positive(),
    data: callToActionDataSchema,
  }),
]);

export const videoProjectSchema = z.object({
  fps: z.number().int().positive(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  brand: brandSchema,
  scenes: z.array(sceneSchema).min(1),
});

export type Brand = z.infer<typeof brandSchema>;
export type HeroShowcaseData = z.infer<typeof heroShowcaseDataSchema>;
export type UiHover3DData = z.infer<typeof uiHover3DDataSchema>;
export type AiChatReplyData = z.infer<typeof aiChatReplyDataSchema>;
export type CallToActionData = z.infer<typeof callToActionDataSchema>;
export type VideoScene = z.infer<typeof sceneSchema>;
export type VideoProject = z.infer<typeof videoProjectSchema>;
