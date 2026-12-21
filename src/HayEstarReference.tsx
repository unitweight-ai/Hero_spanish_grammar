export const hayEstarQuestion = "hay와 estar는 ‘있다’를 어떻게 구별하나요?";

// estar shows third-person singular and plural side by side for comparison with impersonal haber.
const tenses = [
  ["현재", "hay", "있어요", "está / están", "지금 그곳에 있어요"],
  ["단순과거", "hubo", "있었어요 · 끝난 일", "estuvo / estuvieron", "그곳에 있었어요 · 끝난 때나 기간"],
  ["불완료과거", "había", "있었어요 · 당시 배경", "estaba / estaban", "그때 그곳에 있었어요 · 당시 상태"],
  ["현재완료", "ha habido", "지금까지 있었어요", "ha estado / han estado", "지금까지 그곳에 있었어요"],
  ["과거완료", "había habido", "그때까지 이미 있었어요", "había estado / habían estado", "그 과거 시점보다 앞서 그곳에 있었어요"],
  ["단순미래", "habrá", "있을 거예요", "estará / estarán", "그곳에 있을 거예요"],
  ["미래완료", "habrá habido", "그때까지 있었을 거예요", "habrá estado / habrán estado", "그때까지 그곳에 있었을 거예요"],
  ["단순조건법", "habría", "있을 텐데요", "estaría / estarían", "그곳에 있을 텐데요"],
  ["조건법 완료", "habría habido", "있었을 텐데요", "habría estado / habrían estado", "그곳에 있었을 텐데요"],
] as const;

export default function HayEstarReference() {
  return <>
    <h2 className="text-base font-extrabold text-[#482788]">참고: 시제별 변화형과 뜻</h2>
    <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-[#574a70]">
      <b lang="es">haber</b>는 존재를 말할 때 뒤에 복수 명사가 와도 같은 형태를 써요. <b lang="es">estar</b>는 주어에 따라 바뀌어요. 표에는 3인칭 단수와 복수 형태를 순서대로 실었어요.
    </p>
    <div className="mt-4 overflow-hidden rounded-xl border border-[#d9cfee] bg-white/90">
      <table aria-label="존재를 나타내는 haber와 위치를 나타내는 estar의 시제 비교" className="w-full table-fixed border-collapse text-left text-sm">
        <thead className="bg-[#f7f2ff] text-[#482788]">
          <tr><th scope="col" className="w-[23%] px-2 py-2 sm:w-[19%] sm:px-3">시제</th><th scope="col" className="w-[34%] px-2 py-2 sm:px-3"><span lang="es">haber</span> · 존재</th><th scope="col" className="px-2 py-2 sm:px-3"><span lang="es">estar</span> · 위치</th></tr>
        </thead>
        <tbody className="divide-y divide-[#e5dff2] border-t border-[#e5dff2]">
          {tenses.map(([tense, haber, existence, estar, position]) => <tr key={tense} className="align-top">
            <th scope="row" className="px-2 py-2.5 font-semibold text-[#482788] sm:px-3">{tense}</th>
            <td className="px-2 py-2.5 sm:px-3"><b lang="es">{haber}</b><span className="mt-0.5 block leading-relaxed text-[#574a70]">{existence}</span></td>
            <td className="px-2 py-2.5 sm:px-3"><b lang="es">{estar}</b><span className="mt-0.5 block leading-relaxed text-[#574a70]">{position}</span></td>
          </tr>)}
        </tbody>
      </table>
    </div>
    <div className="mt-4 space-y-1 text-sm leading-relaxed text-[#574a70]">
      <p><b lang="es" className="text-[#482788]">Hay dos farmacias en el barrio.</b> 이 동네에 약국이 두 곳 있어요.</p>
      <p><b lang="es" className="text-[#482788]">Las dos farmacias están al lado del banco.</b> 그 두 약국은 은행 옆에 있어요.</p>
    </div>
  </>;
}
