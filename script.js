(function(){
      const blob = document.getElementById('blob');
      let targetX = window.innerWidth * 0.65;
      let targetY = window.innerHeight * 0.35;
      let currentX = targetX;
      let currentY = targetY;

      const isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

      function onMove(e){
        targetX = e.clientX;
        targetY = e.clientY;
        blob.style.opacity = 0.38;
      }

      if (isFinePointer) {
        window.addEventListener('pointermove', onMove, { passive: true });
      } else {
        blob.style.opacity = 0.22;
      }

      function animate(){
        currentX += (targetX - currentX) * 0.08;
        currentY += (targetY - currentY) * 0.08;
        blob.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
        requestAnimationFrame(animate);
      }
      animate();
    })();

    (function(){
      const els = document.querySelectorAll('.reveal');
      const io = new IntersectionObserver((entries) => {
        for (const entry of entries){
          if (entry.isIntersecting){
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        }
      }, { threshold: 0.12 });

      els.forEach(el => io.observe(el));
    })();
