import Image from 'next/image';

interface NewsContentProps {
  content: string;
}

interface ContentPart {
  type: 'text' | 'image';
  content?: string;
  alt?: string;
  src?: string;
}

export default function NewsContent({ content }: NewsContentProps) {
  // Procesar el contenido para convertir imágenes markdown a componentes Image
  const processContent = (text: string): ContentPart[] => {
    // Patrón para encontrar imágenes markdown: ![alt](src)
    const imageRegex = /!\[([^\]]*)\]\(([^)]+)\)/g;
    
    const parts: ContentPart[] = [];
    let lastIndex = 0;
    let match;
    
    while ((match = imageRegex.exec(text)) !== null) {
      // Agregar texto antes de la imagen
      if (match.index > lastIndex) {
        parts.push({
          type: 'text',
          content: text.slice(lastIndex, match.index)
        });
      }
      
      // Agregar la imagen
      parts.push({
        type: 'image',
        alt: match[1] || '',
        src: match[2] || ''
      });
      
      lastIndex = match.index + match[0].length;
    }
    
    // Agregar el texto restante
    if (lastIndex < text.length) {
      parts.push({
        type: 'text',
        content: text.slice(lastIndex)
      });
    }
    
    return parts;
  };
  
  const processedContent = processContent(content);
  
  return (
    <div className="prose prose-invert prose-lg max-w-none">
      {processedContent.map((part, index) => {
        if (part.type === 'text' && part.content) {
          return (
            <div 
              key={index}
              className="text-zinc-200 leading-relaxed mb-8 text-lg font-light"
              dangerouslySetInnerHTML={{ 
                __html: part.content
                  .replace(/\n/g, '<br />')
                  .replace(/### (.*)/g, '<h3 class="text-2xl font-bold text-white mb-4 mt-8">$1</h3>')
                  .replace(/## (.*)/g, '<h2 class="text-3xl font-bold text-white mb-6 mt-10">$1</h2>')
                  .replace(/# (.*)/g, '<h1 class="text-4xl font-bold text-white mb-8 mt-12">$1</h1>')
                  .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-white">$1</strong>')
                  .replace(/\*(.*?)\*/g, '<em class="italic text-zinc-300">$1</em>')
                  .replace(/^- (.*)/gm, '<li class="ml-4 mb-2">• $1</li>')
                  .replace(/(<li[\s\S]*?<\/li>)/g, '<ul class="list-disc list-inside mb-6 space-y-2">$1</ul>')
              }}
            />
          );
        }
        
        if (part.type === 'image' && part.src) {
          return (
            <div key={index} className="my-12">
              <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl bg-zinc-900 shadow-xl">
                <Image
                  src={part.src}
                  alt={part.alt || ''}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 80vw"
                />
              </div>
              {part.alt && (
                <p className="text-center text-zinc-400 text-sm mt-4 italic font-light">
                  {part.alt}
                </p>
              )}
            </div>
          );
        }
        
        return null;
      })}
    </div>
  );
}
