<script lang="ts">
    import { preventDefault } from "svelte/legacy";

    import BiggerPicture from "bigger-picture";
    import "bigger-picture/css";

    import { onMount } from "svelte";

    let { images } = $props();

    let biggerPicture;
    let imageLinks;

    onMount(() => {
        biggerPicture = new BiggerPicture({
            target: document.body,
        });

        imageLinks = document.querySelectorAll(".gallery-link");
    });

    function openGallery(event) {
        biggerPicture.open({
            items: imageLinks,
            el: event.currentTarget,
        });
    }
</script>

<div id="gallery">
    {#each images as image}
        <a
            class="gallery-link"
            href={image.full}
            data-img={image.full}
            data-thumb={image.thumb}
            data-width={image.width}
            data-height={image.height}
            data-alt={image.alt}
            onclick={preventDefault(openGallery)}
        >
            <img
                src={image.thumb}
                width={image.thumbWidth}
                height={image.thumbHeight}
                alt={image.alt}
                loading="lazy"
                decoding="async"
            />
        </a>
    {/each}
</div>

<style>
    #gallery {
        display: flex;
        align-items: end;
        justify-content: center;
        flex-wrap: wrap;
    }

    img {
        height: 40vh;
        width: auto;
        max-width: 100%;
        object-fit: contain;
    }
</style>