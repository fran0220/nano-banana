
import type { Transformation } from './types';

export const TRANSFORMATIONS: Transformation[] = [
  // Viral & Fun Transformations
  { 
    title: "Custom Prompt", 
    prompt: "CUSTOM", 
    emoji: "✍️",
    description: "Describe any change you can imagine. Your creativity is the only limit!",
    categories: ['art_illustration']
  },
  {
    title: "ID Photo 2-Inch",
    prompt: "截取图片人像头部，帮我做成2寸证件照，要求:\n  1、蓝底\n  2、职业正装\n  3、正脸\n  4、微笑",
    emoji: "🪪",
    description: "Create a 2-inch ID photo with blue background, formal attire, frontal face, and a slight smile.",
    categories: ['utility_enhancement']
  },
  { 
    title: "3D Figurine", 
    prompt: "turn this photo into a character figure. Behind it, place a box with the character’s image printed on it, and a computer showing the Blender modeling process on its screen. In front of the box, add a round plastic base with the character figure standing on it. set the scene indoors if possible", 
    emoji: "🧍",
    description: "Turns your photo into a collectible 3D character figurine, complete with packaging.",
    categories: ['fun_play']
  },
  { 
    title: "Funko Pop Figure", 
    prompt: "Transform the person into a Funko Pop figure, shown inside and next to its packaging.", 
    emoji: "📦",
    description: "Reimagines your subject as an adorable Funko Pop! vinyl figure in its box.",
    categories: ['fun_play']
  },
  { 
    title: "LEGO Minifigure", 
    prompt: "Transform the person into a LEGO minifigure, inside its packaging box.", 
    emoji: "🧱",
    description: "Builds a LEGO minifigure version of your subject, ready for play.",
    categories: ['fun_play']
  },
  { 
    title: "Crochet Doll", 
    prompt: "Transform the subject into a handmade crocheted yarn doll with a cute, chibi-style appearance.", 
    emoji: "🧶",
    description: "Transforms your image into a soft, handmade crochet doll.",
    categories: ['fun_play']
  },
  { 
    title: "Anime to Cosplay", 
    prompt: "Generate a highly detailed, realistic photo of a person cosplaying the character in this illustration. Replicate the pose, expression, and framing.", 
    emoji: "🎭",
    description: "Brings an anime character to life as a realistic cosplay photo.",
    categories: ['fun_play']
  },
  { 
    title: "Cute Plushie", 
    prompt: "Turn the person in this photo into a cute, soft plushie doll.", 
    emoji: "🧸",
    description: "Converts your subject into a cuddly, soft plushie toy.",
    categories: ['fun_play']
  },
  { 
    title: "Acrylic Keychain", 
    prompt: "Turn the subject into a cute acrylic keychain, shown attached to a bag.", 
    emoji: "🔑",
    description: "Creates a cute acrylic keychain of your subject, perfect for hanging on a bag.",
    categories: ['product_branding']
  },
  
  // Photorealistic & Enhancement
  { 
    title: "HD Enhance", 
    prompt: "Enhance this image to high resolution, improving sharpness and clarity.", 
    emoji: "🔍",
    description: "Upscales your image, adding sharpness, clarity, and detail for a high-res look.",
    categories: ['utility_enhancement']
  },
  { 
    title: "Pose Reference", 
    prompt: "Apply the pose from the second image to the character in the first image. Render as a professional studio photograph.",
    emoji: "💃",
    description: "Applies a pose from one image to a character from another.",
    isMultiImage: true,
    primaryUploaderTitle: "Character",
    primaryUploaderDescription: "The main character",
    secondaryUploaderTitle: "Pose Reference",
    secondaryUploaderDescription: "The pose to apply",
    categories: ['fun_play']
  },
  { 
    title: "To Photorealistic", 
    prompt: "Turn this illustration into a photorealistic version.", 
    emoji: "🪄",
    description: "Converts drawings or illustrations into stunningly realistic photos.",
    categories: ['art_illustration']
  },
  { 
    title: "Fashion Magazine", 
    prompt: "Transform the photo into a stylized, ultra-realistic fashion magazine portrait with cinematic lighting.", 
    emoji: "📸",
    description: "Gives your photo a high-fashion, editorial look worthy of a magazine cover.",
    categories: ['people_fashion']
  },
  { 
    title: "Hyper-realistic", 
    prompt: "Generate a hyper-realistic, fashion-style photo with strong, direct flash lighting, grainy texture, and a cool, confident pose.", 
    emoji: "✨",
    description: "Applies a gritty, direct-flash photography style for a cool, hyper-realistic vibe.",
    categories: ['people_fashion']
  },

  // Design & Product
  { 
    title: "Architecture Model", 
    prompt: "Convert this photo of a building into a miniature architecture model, placed on a cardstock in an indoor setting. Show a computer with modeling software in the background.", 
    emoji: "🏗️",
    description: "Transforms a building into a detailed miniature architectural model.",
    categories: ['home_space']
  },
  { 
    title: "Product Render", 
    prompt: "Turn this product sketch into a photorealistic 3D render with studio lighting.", 
    emoji: "💡",
    description: "Turns a product sketch into a professional, photorealistic 3D render.",
    categories: ['product_branding']
  },
  { 
    title: "Soda Can Design", 
    prompt: "Design a soda can using this image as the main graphic, and show it in a professional product shot.", 
    emoji: "🥤",
    description: "Wraps your image onto a soda can and places it in a slick product shot.",
    categories: ['product_branding']
  },
  { 
    title: "Industrial Design Render", 
    prompt: "Turn this industrial design sketch into a realistic product photo, rendered with light brown leather and displayed in a minimalist museum setting.", 
    emoji: "🛋️",
    description: "Renders an industrial design sketch as a real product in a museum setting.",
    categories: ['product_branding']
  },

  // Artistic & Stylistic
  { 
    title: "Color Palette Swap",
    prompt: "Turn this image into a clean, hand-drawn line art sketch.", // Step 1 prompt
    stepTwoPrompt: "Color the line art using the colors from the second image.", // Step 2 prompt
    emoji: "🎨",
    description: "Converts an image to line art, then colors it using a second image as a palette.",
    isMultiImage: true,
    isTwoStep: true,
    primaryUploaderTitle: "Original Image",
    primaryUploaderDescription: "The image to transform",
    secondaryUploaderTitle: "Color Palette",
    secondaryUploaderDescription: "The color reference",
    categories: ['art_illustration'],
    secondaryResultLabelKey: 'result.image.lineArt',
    finalResultLabelKey: 'result.image.final'
  },
  { 
    title: "Line Art Drawing", 
    prompt: "Turn the image into a clean, hand-drawn line art sketch.", 
    emoji: "✍🏻",
    description: "Reduces your photo to its essential lines, creating a clean sketch.",
    categories: ['art_illustration']
  },
  { 
    title: "Painting Process", 
    prompt: "Generate a 4-panel grid showing the artistic process of creating this image, from sketch to final render.", 
    emoji: "🖼️",
    description: "Shows a 4-step grid of your image being created, from sketch to final painting.",
    categories: ['art_illustration']
  },
  { 
    title: "Marker Sketch", 
    prompt: "Redraw the image in the style of a Copic marker sketch, often used in design.", 
    emoji: "🖊️",
    description: "Reimagines your photo as a vibrant sketch made with Copic markers.",
    categories: ['art_illustration']
  },
  { 
    title: "Add Illustration", 
    prompt: "Add a cute, cartoon-style illustrated couple into the real-world scene, sitting and talking.", 
    emoji: "🧑‍🎨",
    description: "Adds charming, hand-drawn characters into your real-world photo.",
    categories: ['art_illustration']
  },
  { 
    title: "Cyberpunk", 
    prompt: "Transform the scene into a futuristic cyberpunk city.", 
    emoji: "🤖",
    description: "Transforms your scene into a neon-drenched, futuristic cyberpunk city.",
    categories: ['art_illustration']
  },
  { 
    title: "Van Gogh Style", 
    prompt: "Reimagine the photo in the style of Van Gogh's 'Starry Night'.", 
    emoji: "🌌",
    description: "Repaints your photo with the iconic, swirling brushstrokes of 'Starry Night'.",
    categories: ['art_illustration']
  },

  // Utility & Specific Edits
  { 
    title: "Isolate & Enhance", 
    prompt: "Isolate the person in the masked area and generate a high-definition photo of them against a neutral background.", 
    emoji: "🎯",
    description: "Cuts out a masked subject and creates a clean, high-definition portrait.",
    categories: ['utility_enhancement']
  },
  { 
    title: "3D Screen Effect", 
    prompt: "For an image with a screen, add content that appears to be glasses-free 3D, popping out of the screen.", 
    emoji: "📺",
    description: "Makes content on a screen in your photo appear to pop out in 3D.",
    categories: ['utility_enhancement']
  },
  { 
    title: "Makeup Analysis", 
    prompt: "Analyze the makeup in this photo and suggest improvements by drawing with a red pen.", 
    emoji: "💄",
    description: "Analyzes makeup in a portrait and suggests improvements with red-pen markup.",
    categories: ['people_fashion']
  },
  { 
    title: "Change Background", 
    prompt: "Change the background to a Y2K aesthetic style.", 
    emoji: "🪩",
    description: "Swaps the existing background for a cool, retro Y2K aesthetic.",
    categories: ['utility_enhancement']
  },
  
  // Fashion - New
  { 
    title: "Virtual Try-On", 
    prompt: "将输入图像中人物的服装替换为参考图像中显示的目标服装。保持人物的姿势、面部表情、背景和整体真实感不变。让新服装看起来自然、合身，并与光线和阴影保持一致。不要改变人物的身份或环境——只改变衣服",
    stepTwoPrompt: "时尚情绪板拼贴画。用模特所穿单品的剪纸图案围绕肖像画。用俏皮的马克笔字体添加手写笔记和草图，并用英文标注每件单品的品牌名称和来源。整体美感应该兼具创意和可爱。",
    emoji: "👗",
    description: "Try on garments from a reference image, then create a playful fashion moodboard collage.",
    isMultiImage: true,
    isTwoStep: true,
    primaryUploaderTitle: "Model",
    primaryUploaderDescription: "The person to try on",
    secondaryUploaderTitle: "Garment",
    secondaryUploaderDescription: "The clothing reference",
    categories: ['people_fashion'],
    secondaryResultLabelKey: 'result.image.tryOn',
    finalResultLabelKey: 'result.image.moodboard'
  },
  {
    title: "Virtual Makeup",
    prompt: "为图一人物化上图二的妆，还保持图一的姿势",
    emoji: "💋",
    description: "Apply makeup from a reference image onto the subject while preserving pose and identity.",
    isMultiImage: true,
    isTwoStep: true,
    primaryUploaderTitle: "Subject",
    primaryUploaderDescription: "The person to apply makeup to",
    secondaryUploaderTitle: "Makeup Reference",
    secondaryUploaderDescription: "The reference makeup/style",
    categories: ['people_fashion'],
    secondaryResultLabelKey: 'result.image.makeupResult',
    finalResultLabelKey: 'result.image.referenceComparison'
  },
  {
    title: "Hairstyle Design",
    prompt: "以九宫格的方式生成这个人不同发型的头像",
    emoji: "💇",
    description: "Generate a 3x3 grid of different hairstyles for the person.",
    categories: ['people_fashion']
  },
  
  // Home / Lifestyle
  {
    title: "Floor Plan to 3D Isometric",
    prompt: "帮我把这个住宅平面图转换为房屋的等距照片级真实感 3D 渲染。",
    emoji: "🏠",
    description: "Convert a residential floor plan into an isometric, photorealistic 3D render of the house.",
    categories: ['home_space']
  },
  {
    title: "Interior Staging",
    prompt: "将这张家居/产品的室内照片进行时尚摆场布置，营造生活方式场景。统一光线与色调，合理摆放道具，突出主体质感，形成可发布的家居产品大片。",
    emoji: "🏡",
    description: "Stage interiors or home products into a polished lifestyle photoshoot.",
    categories: ['home_space']
  },
  {
    title: "Meal Calorie Annotation",
    prompt: "用食物名称、卡路里密度和近似卡路里来注释这顿饭",
    emoji: "🍽️",
    description: "Annotate the meal with food names, calorie density, and approximate calories.",
    categories: ['utility_enhancement']
  },
];
