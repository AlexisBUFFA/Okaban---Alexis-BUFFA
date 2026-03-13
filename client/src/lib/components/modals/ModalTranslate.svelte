<script>
    let { modalId, translateCard ,language } = $props();
</script>

<!-- Open the modal using ID.showModal() method -->
<dialog id={modalId} class="modal">
<div class="flex flex-col gap-2 modal-box">
    <form onsubmit={translateCard}>
        <div class="flex justify-center">
            <select name="country" id="country-select" bind:value={language}>
                <option value=""
                    >--Veuillez choisir une langue de traduction--</option
                >
                <option value="Français">Français</option>
                <option value="Anglais">Anglais</option>
                <option value="Allemand">Allemand</option>
                <option value="Espagnol">Espagnol</option>
                <option value="Italien">Italien</option>
                <option value="Javanais">Javanais</option>
                <option value="Japonais">Japonais</option>
                <option value="Chinois">Chinois</option>
                <option value="Coréen">Coréen</option>
                <option value="Arménien">Arménien</option>
                <option value="Arabe">Arabe</option>
            </select>
            <button class="bg-blue-500 text-white px-2 py-1 rounded"
                >Traduire</button
            >
        </div>
    </form>
    <form method="dialog">
        <div class="flex justify-center">
            <button class="bg-red-500 text-white px-2 py-1 rounded"
                >Annuler</button
            >
        </div>
    </form>
</div>
</dialog>