import fs from 'fs';
const p = 'C:/Window_DEV/github/pet-tipspedia/content/play/dog-tug.md';
let content = fs.readFileSync(p, 'utf8');
if (!content.includes('image:')) {
  content = content.replace(
    'lead: true',
    'lead: true\nimage: "/images/posts/dog-tug.webp"\nimageThumb: "/images/thumbs/dog-tug.webp"\nimageAlt: "강아지 터그놀이 정석"'
  );
  fs.writeFileSync(p, content, 'utf8');
  console.log('Successfully updated dog-tug.md with images');
} else {
  console.log('Already has image:');
}

