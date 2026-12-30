/** 이미지 주소를 지우기 전에 기다리는 시간 */
const REVOKE_MS = 60_000;

/** 이미지를 받아서 기기에 파일로 저장한다. 받지 못하면 던진다. */
export async function saveImage(imageUrl: string, fileName: string) {
  const response = await fetch(imageUrl);
  if (!response.ok) throw new Error(`이미지 응답: ${response.status}`);
  const url = URL.createObjectURL(await response.blob());
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  // 누른 뒤에 주소를 읽는 브라우저도 있어서, 받을 시간을 두고 지운다.
  setTimeout(() => URL.revokeObjectURL(url), REVOKE_MS);
}
