export async function mintStubNFT() {
  await new Promise(r=>setTimeout(r,1500));
  return 'EQC' + crypto.randomUUID().replace(/-/g,'').slice(0,32);
}
